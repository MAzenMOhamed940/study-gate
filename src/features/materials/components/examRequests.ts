import { generatePdfQuizAction, submitPdfQuizAction } from "../actions/quiz.actions";
import { MAX_QUIZ_QUESTIONS, QUIZ_TEXT_BUDGET, type Letter, type QuizGrade, type StudyQuiz } from "../schemas/quiz.schema";
import type { WorkspaceMaterial } from "../schemas/workspace.schema";
import { quizPassagesFromPdf } from "./pdfSource";

export async function prepareExam(cardId: number, files: WorkspaceMaterial[], count: number, signal: AbortSignal, report: (message: string) => void): Promise<StudyQuiz> {
  const questions: StudyQuiz["questions"] = [];
  const seen = new Set<string>();
  const groups = Math.min(count, files.length);
  for (let i = 0; i < groups; i++) {
    const sources: string[] = [];
    const group = files.slice(Math.floor(i * files.length / groups), Math.floor((i + 1) * files.length / groups));
    for (const file of group) {
      signal.throwIfAborted();
      report(`Reading ${file.name}…`);
      const text = file.url && await quizPassagesFromPdf(file.url, Math.floor(QUIZ_TEXT_BUDGET / group.length));
      if (!text || text.trim().length < 5) throw new Error(`Could not read text from “${file.name}”.`);
      sources.push(text);
    }
    const target = Math.floor(count / groups) + (i < count % groups ? 1 : 0);
    let remaining = target;
    let stalled = 0;
    while (remaining > 0) {
      signal.throwIfAborted();
      report(`Preparing questions · ${questions.length} of ${count} ready`);
      const position = ((target - remaining) / target + stalled / 3) % 1;
      const result = await generatePdfQuizAction(cardId, sources, Math.min(MAX_QUIZ_QUESTIONS, remaining), position);
      signal.throwIfAborted();
      if (!result.ok) throw new Error(result.message);
      const before = remaining;
      for (const q of result.quiz.questions) {
        const key = q.question.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
        if (seen.has(key)) continue;
        seen.add(key);
        questions.push(q);
        remaining--;
      }
      stalled = before === remaining ? stalled + 1 : 0;
      if (stalled >= 3) throw new Error("The selected PDFs did not yield enough different questions. Try a smaller exam.");
    }
  }
  return { questions, complete: false };
}

export async function gradeExam(quiz: StudyQuiz, answers: Record<string, Letter>): Promise<QuizGrade> {
  const details: QuizGrade["details"] = [];
  for (let i = 0; i < quiz.questions.length; i += MAX_QUIZ_QUESTIONS) {
    const selections = quiz.questions.slice(i, i + MAX_QUIZ_QUESTIONS).map(({ quizId, id }) => ({
      // The answer-check endpoint also provides the key for reviewing skipped questions.
      quizId, id, answer: answers[quizId + ":" + id] ?? "A",
    }));
    const result = await submitPdfQuizAction(selections, false);
    if (!result.ok) throw new Error(result.message);
    for (const item of result.grade.details) details.push({ ...item, is_correct: Boolean(answers[item.question_id]) && item.is_correct });
  }
  return { details, score: details.filter(item => item.is_correct).length, total: quiz.questions.length };
}
