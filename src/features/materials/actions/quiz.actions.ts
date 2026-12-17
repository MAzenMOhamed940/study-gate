"use server";

import { z } from "zod";
import { accountProjectId, StudyAiApiError } from "../services/ai-project.server";
import { postStudyAi } from "../services/study-ai.server";
import { gradeSchema, letterSchema, MAX_QUIZ_QUESTIONS, QUIZ_TEXT_BUDGET, quizSchema, type ApiQuiz, type Letter, type StudyQuiz } from "../schemas/quiz.schema";

const positiveId = z.number().int().positive();
const normalize = (text: string) => text.normalize("NFKC").replace(/\s+/g, " ").trim().toLowerCase();

function relevantExcerpts(passages: string, fact: string) {
  const chunks = passages.split("\n").flatMap(page => page.match(/[\s\S]{1,650}(?:\s|$)|[\s\S]{1,650}/g) ?? []);
  const terms = new Set(normalize(fact).match(/[\p{L}\p{N}]{3,}/gu));
  const ranked = chunks.map(chunk => {
    const words = new Set(normalize(chunk).match(/[\p{L}\p{N}]+/gu));
    return { chunk, score: [...terms].filter(term => words.has(term)).length };
  }).sort((a, b) => b.score - a.score);
  return ranked.slice(0, 2).map(item => item.chunk).join("\n");
}

// Generation is scoped to the subject. Check the official explanation against the
// selected PDF before including this item. Reading the key does not submit an attempt.
async function supportedByPdf(project: string, cardId: number, quizId: number, question: ApiQuiz["questions"][number], sources: string[]) {
  const response = await postStudyAi("/quiz/answer/" + project + "/" + quizId, { question_id: question.id, answer: "A" });
  const review = gradeSchema.shape.details.element.parse(response.result);
  const texts = sources.map(normalize);
  const explanation = normalize(review.explanation);
  if (explanation.length >= 25 && texts.some(text => text.includes(explanation))) return true;

  const answer = question.options[review.correct_answer];
  const excerpt = relevantExcerpts(sources.join("\n"), [question.question, answer, review.explanation].join(" "));
  const payload = {
    card_id: cardId, conversation_id: null, action: "chat", stream: false,
    question: [
      "Find a verbatim quotation in the PDF extract that proves the statement in context.",
      "Reply with only the shortest supporting sentence, or NONE if unsupported.",
      "Context: " + question.question, "Statement: " + answer, "PDF extract:", excerpt,
    ].join("\n"),
  };
  const proof = await postStudyAi("/chat/" + project, payload, 120_000).catch(error => {
    if (!(error instanceof StudyAiApiError) || !error.message.includes("timed out")) throw error;
    return postStudyAi("/chat/" + project, payload, 120_000);
  });
  if (typeof proof.answer !== "string") return false;
  const quote = normalize(proof.answer).replace(/^(?:quote|quotation)\s*:\s*/i, "").replace(/^["“]|["”]$/g, "").trim();
  return quote.length >= 5 && normalize(excerpt).includes(quote) && texts.some(text => text.includes(quote));
}

export async function generatePdfQuizAction(cardId: number, sources: string[], questionCount: number, topicPosition = 0) {
  if (!z.number().int().min(1).max(MAX_QUIZ_QUESTIONS).safeParse(questionCount).success) {
    return { ok: false as const, message: `Choose between 1 and ${MAX_QUIZ_QUESTIONS} questions.` };
  }
  if (!positiveId.safeParse(cardId).success || !z.number().min(0).max(1).safeParse(topicPosition).success ||
      !z.array(z.string().trim().min(5)).min(1).safeParse(sources).success ||
      sources.reduce((total, text) => total + text.length, 0) > QUIZ_TEXT_BUDGET) {
    return { ok: false as const, message: "Select readable PDFs to create a quiz." };
  }
  try {
    const project = encodeURIComponent(await accountProjectId());
    const questions: StudyQuiz["questions"] = [];
    const seen = new Set<string>();
    // Give each PDF its own share when there are enough questions. Otherwise
    // pool the PDFs into groups so every selected file is eligible.
    const groupCount = Math.min(questionCount, sources.length);
    let complete = false;
    for (let i = 0; i < groupCount; i++) {
      const group = sources.slice(Math.floor(i * sources.length / groupCount), Math.floor((i + 1) * sources.length / groupCount));
      const count = Math.floor(questionCount / groupCount) + (i < questionCount % groupCount ? 1 : 0);
      const part = await generateFromSources(project, cardId, group, count, seen, topicPosition);
      questions.push(...part.questions);
      complete = groupCount === 1 && part.complete;
    }
    return { ok: true as const, quiz: { questions, complete } };
  } catch (error) {
    return { ok: false as const, message: error instanceof StudyAiApiError ? error.message : "Could not generate this quiz. Please try again." };
  }
}

async function generateFromSources(project: string, cardId: number, sources: string[], target: number, seen: Set<string>, topicPosition: number): Promise<StudyQuiz> {
  const questions: StudyQuiz["questions"] = [];
  for (let attempt = 0; attempt < 3; attempt++) {
    const remaining = target - questions.length;
    const size = Math.max(1, Math.floor(700 / sources.length));
    const topic = sources.map(text => {
      const position = topicPosition + attempt / 2;
      const offset = Math.floor(Math.max(0, text.length - size) * (position > 1 ? position - 1 : position));
      return text.slice(offset, offset + size);
    }).join("\n");
    const response = await postStudyAi("/quiz/generate/" + project, {
      card_id: cardId, question_count: remaining, difficulty: "medium",
      topic,
    }, 510_000);
    const quiz = quizSchema.parse(response.quiz);
    // Verify a pair at a time to keep requests short and bound concurrent AI calls.
    for (let i = 0; i < quiz.questions.length && questions.length < target; i += 2) {
      const batch = quiz.questions.slice(i, i + 2);
      const verified = await Promise.all(batch.map(q => supportedByPdf(project, cardId, quiz.quiz_id, q, sources)));
      for (const [index, question] of batch.entries()) {
        const key = normalize(question.question).replace(/[^\p{L}\p{N}]+/gu, " ").trim();
        if (!verified[index] || seen.has(key) || questions.length === target) continue;
        seen.add(key);
        questions.push({ ...question, quizId: quiz.quiz_id });
      }
    }
    if (questions.length === target) return { questions, complete: remaining === target && quiz.questions.length === target };
  }
  throw new StudyAiApiError("Could not verify enough different questions across your selected PDFs. Try fewer questions or change the selection.");
}

export async function submitPdfQuizAction(answers: { quizId: number; id: string; answer: Letter }[], complete: boolean) {
  const parsed = z.array(z.object({ quizId: positiveId, id: z.string().min(1), answer: letterSchema })).min(1).max(MAX_QUIZ_QUESTIONS).safeParse(answers);
  if (!parsed.success) {
    return { ok: false as const, message: "Choose an option for each question." };
  }
  try {
    const project = encodeURIComponent(await accountProjectId());
    const quizId = parsed.data[0].quizId;
    if (complete && parsed.data.every(item => item.quizId === quizId)) {
      const byId = Object.fromEntries(parsed.data.map(item => [item.id, item.answer]));
      const response = await postStudyAi("/quiz/submit/" + project + "/" + quizId, { answers: byId });
      const grade = gradeSchema.parse(response.result);
      const details = grade.details.map(item => ({ ...item, question_id: quizId + ":" + item.question_id }));
      return { ok: true as const, grade: { ...grade, details } };
    }
    // IDs such as q1 repeat across generated batches. Grade each displayed question in its own quiz.
    const details = await Promise.all(parsed.data.map(async ({ quizId, id, answer }) => {
      const response = await postStudyAi("/quiz/answer/" + project + "/" + quizId, { question_id: id, answer });
      const detail = gradeSchema.shape.details.element.parse(response.result);
      return { ...detail, question_id: quizId + ":" + detail.question_id };
    }));
    return { ok: true as const, grade: { details, score: details.filter(item => item.is_correct).length, total: details.length } };
  } catch (error) {
    return { ok: false as const, message: error instanceof StudyAiApiError ? error.message : "Could not grade this quiz. Please try again." };
  }
}
