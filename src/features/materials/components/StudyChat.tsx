"use client";

import { useEffect, useRef, useState, useTransition, type KeyboardEvent } from "react";
import { ArrowUp, BookOpen, LoaderCircle, Sparkles } from "lucide-react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { MIN_EXAM_FILES, MIN_EXAM_QUESTIONS, examSettingsSchema } from "../schemas/exam.schema";
import { sendStudyMessageAction } from "../actions/workspace.actions";
import { generatePdfQuizAction } from "../actions/quiz.actions";
import { MAX_QUIZ_QUESTIONS, QUIZ_TEXT_BUDGET, type StudyQuiz } from "../schemas/quiz.schema";
import ChatQuiz from "./ChatQuiz";
import type { WorkspaceChapter } from "../schemas/workspace.schema";
import { quizPassagesFromPdf } from "./pdfSource";

type ChatMessage = {
  id: string;
  role: "assistant" | "user";
  content: string;
  quiz?: StudyQuiz;
};

// An Arabic explanation can begin with an English package name or inline code.
function chatDirection(text: string) {
  const prose = text.replace(/`[^`]*`|https?:\/\/\S+/g, "");
  const words = prose.match(/\p{L}+/gu)?.slice(0, 5) ?? [];
  const arabicWords = words.filter(word => /\p{Script=Arabic}/u.test(word));
  return arabicWords.length > words.length / 2 ? "rtl" : "auto";
}

const welcomeMessage = (subjectName: string): ChatMessage => ({
  id: "welcome",
  role: "assistant",
  content: `I'm ready to help you study ${subjectName}. Ask a question about your materials, or use one of the study actions below.`,
});

export default function StudyChat({ hidden, cardId, subjectName, chapters, activeChapter, selectedFileId, totalMaterials, conversationId, setConversationId }: {
  chapters: WorkspaceChapter[];
  selectedFileId: string | null;
  hidden: boolean;
  cardId: number;
  subjectName: string;
  activeChapter: WorkspaceChapter | null;
  totalMaterials: number;
  conversationId: string | null;
  setConversationId: (value: string | null) => void;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage(subjectName)]);
  const [draft, setDraft] = useState("");
  const [preparingQuiz, setPreparingQuiz] = useState(false);
  const [quizFileIds, setQuizFileIds] = useState<string[] | null>(null);
  const [questionCount, setQuestionCount] = useState(3);
  const router = useRouter();
  const [examSetup, setExamSetup] = useState(false);
  const [examCount, setExamCount] = useState("10");
  const [minutes, setMinutes] = useState("30");
  const [isPending, startTransition] = useTransition();
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const latestQuizRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (messages.at(-1)?.quiz && latestQuizRef.current) {
      latestQuizRef.current.scrollIntoView({ block: "start", behavior: "smooth" });
      return;
    }
    chatScrollRef.current?.scrollTo({ top: chatScrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isPending]);

  const pdfChapters = chapters.map(chapter => ({
    ...chapter, materials: chapter.materials.filter(file => file.url && (file.mimeType === "application/pdf" || /\.pdf$/i.test(file.name))),
  })).filter(chapter => chapter.materials.length);
  const pdfs = pdfChapters.flatMap(chapter => chapter.materials);
  const selectedPdfs = pdfs.filter(file => quizFileIds?.includes(file.id));

  function chooseQuizSize(exam = false) {
    if (!exam && !pdfs.length) {
      toast.info("Upload a PDF to this subject to create a quiz.");
      return;
    }
    setExamSetup(exam);
    const current = pdfChapters.find(chapter => chapter.id === activeChapter?.id)?.materials ?? [];
    const initial = current.find(file => file.id === selectedFileId) ?? (current.length === 1 ? current[0] : undefined);
    setQuizFileIds(initial ? [initial.id] : pdfs.length === 1 ? [pdfs[0].id] : []);
  }

  function startExam() {
    const settings = examSettingsSchema.safeParse({
      files: selectedPdfs.map(file => file.id), count: examCount, minutes, attempt: crypto.randomUUID(),
    });
    if (!settings.success) return;
    const query = new URLSearchParams({ attempt: settings.data.attempt, count: examCount, minutes });
    for (const id of settings.data.files) query.append("file", id);
    router.push(`/materials/${cardId}/exam?${query}`);
  }

  function startQuiz() {
    if (isPending || !selectedPdfs.length) return;
    const names = selectedPdfs.map(file => file.name).join(", ");
    setQuizFileIds(null);
    setPreparingQuiz(true);
    setMessages(current => [...current, {
      id: crypto.randomUUID(), role: "user",
      content: `Quiz me on ${names} with ${questionCount} ${questionCount === 1 ? "question" : "questions"}.`,
    }]);
    startTransition(async () => {
      let content: string;
      let quiz: StudyQuiz | undefined;
      try {
        const sources: string[] = [];
        const limit = Math.floor(QUIZ_TEXT_BUDGET / selectedPdfs.length);
        for (const file of selectedPdfs) {
          const text = await quizPassagesFromPdf(file.url!, limit).catch(() => "");
          if (text.trim().length < 5) throw new Error(`Could not read text from “${file.name}”. Choose a readable PDF or deselect this file.`);
          sources.push(text);
        }
        const result = await generatePdfQuizAction(cardId, sources, questionCount);
        content = result.ok ? names : result.message;
        if (result.ok) quiz = result.quiz;
      } catch (error) { content = error instanceof Error ? error.message : "Could not prepare the quiz. Please try again."; }
      setMessages(current => [...current, { id: crypto.randomUUID(), role: "assistant", content, quiz }]);
    });
  }

  function sendMessage(text = draft) {
    const question = text.trim();
    if (!question || isPending) return;
    const wantsQuiz = /^(?:quiz me\b|(?:make|create|generate|give me)\b.*\bquiz\b|(?:اعمل|اعملي|اعمللي|عايز|هات).*?(?:كويز|اختبار)|اختبرني)/i.test(question);
    if (wantsQuiz) {
      chooseQuizSize();
      if (pdfs.length) setDraft("");
      return;
    }
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: question,
    };
    setMessages((current) => [...current, userMessage]);
    setDraft("");
    setQuizFileIds(null);
    setPreparingQuiz(false);

    startTransition(async () => {
      const result = await sendStudyMessageAction(
        cardId,
        conversationId,
        question,
        activeChapter?.name ?? null,
      );
      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      setConversationId(result.conversationId ?? conversationId);
      setMessages((current) => [
        ...current,
        { id: crypto.randomUUID(), role: "assistant", content: result.answer },
      ]);
    });
  }

  function handleComposerKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  }

  const runQuickAction = (mode: "summary" | "quiz") => {
    if (!activeChapter) {
      toast.info("Create or select a chapter first.");
      return;
    }
    if (mode === "quiz") {
      chooseQuizSize();
    } else {
      sendMessage(`Summarize the chapter “${activeChapter.name}” using my uploaded materials.`);
    }
  };

  return (
    <div className={hidden ? "hidden" : "flex min-h-0 flex-1 flex-col"}>
      <div ref={chatScrollRef} className="min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-6 sm:py-5">
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-4">
          <p className="py-1 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-text-muted">Today</p>
          <div aria-live="polite" className="space-y-4">
            {messages.map((message) => (
              <div key={message.id} ref={message.quiz && message === messages.at(-1) ? latestQuizRef : undefined} className={`flex items-start gap-2.5 ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                {message.role === "assistant" && (
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-primary">
                    <Sparkles aria-hidden="true" className="size-4" />
                  </span>
                )}
                <div className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-6 shadow-(--sg-card-shadow) sm:max-w-[78%] ${message.role === "user" ? "rounded-tr-md bg-primary text-on-primary" : "rounded-tl-md border border-border bg-surface text-text-main"}`}>
                  {message.quiz ? <ChatQuiz quiz={message.quiz} filename={message.content} /> : message.content.split(/\r?\n/).map((line, i) => (
                    <p key={i} dir={chatDirection(line)} className="min-h-lh whitespace-pre-wrap text-start">{line}</p>
                  ))}
                  {!message.quiz && message.role === "assistant" && message.id !== "welcome" && totalMaterials > 0 && (
                    <div className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-soft-blue px-2.5 py-1 text-[10px] font-semibold text-primary-dark">
                      <BookOpen aria-hidden="true" className="size-3" />
                      {subjectName}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isPending && (
              <div className="flex items-center gap-2.5 text-xs text-text-secondary" role="status">
                <span className="flex size-8 items-center justify-center rounded-full border border-border bg-surface text-primary"><Sparkles aria-hidden="true" className="size-4" /></span>
                <span className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2.5"><LoaderCircle aria-hidden="true" className="size-3.5 animate-spin" />{preparingQuiz ? "Preparing questions from your selected materials…" : "Thinking through your materials…"}</span>
              </div>
            )}
          </div>

            <div className="flex flex-wrap gap-2 pl-10 pt-1">
              <button type="button" disabled={isPending || !activeChapter || activeChapter.materials.length === 0} onClick={() => runQuickAction("summary")} className="inline-flex h-9 items-center gap-2 rounded-xl border border-border bg-surface px-3 text-xs font-semibold text-primary transition hover:border-primary/35 hover:bg-soft-blue disabled:cursor-not-allowed disabled:opacity-55">
                <Sparkles aria-hidden="true" className="size-3.5" />Summarize chapter
              </button>
              <button type="button" disabled={isPending || pdfs.length === 0} onClick={() => runQuickAction("quiz")} className="inline-flex h-9 items-center gap-2 rounded-xl border border-border bg-surface px-3 text-xs font-semibold text-primary transition hover:border-primary/35 hover:bg-soft-blue disabled:cursor-not-allowed disabled:opacity-55">
                <BookOpen aria-hidden="true" className="size-3.5" />Quiz me
              </button>
              <button type="button" disabled={isPending} onClick={() => chooseQuizSize(true)} className="inline-flex h-9 items-center rounded-xl bg-primary px-3 text-xs font-semibold text-on-primary disabled:opacity-55">Create exam</button>
            </div>
        </div>
      </div>

      <div className="px-3 pb-3 sm:px-6 sm:pb-5">
        {quizFileIds !== null && (
          <form onSubmit={event => { event.preventDefault(); if (examSetup) startExam(); else startQuiz(); }}
            className="mx-auto mb-2 flex max-h-[54dvh] w-full max-w-4xl flex-wrap items-end gap-3 overflow-y-auto rounded-2xl border border-border bg-surface p-3">
            <fieldset className="w-full min-w-0">
              <legend className="mb-2 text-sm font-semibold text-text-main">{examSetup ? "Exam materials" : "Quiz materials"} · {selectedPdfs.length} selected</legend>
              {examSetup && <p className="mb-2 text-xs text-text-secondary">Select at least {MIN_EXAM_FILES} PDFs. The timer starts when your questions appear.</p>}
              <div className="max-h-40 space-y-2 overflow-y-auto">
                {pdfChapters.map(chapter => (
                  <fieldset key={chapter.id}>
                    <legend className="text-xs font-semibold text-text-secondary">{chapter.name}</legend>
                    {chapter.materials.map(file => (
                      <label key={file.id} className="flex cursor-pointer items-center gap-2 py-1 text-sm text-text-main">
                        <input type="checkbox" className="accent-primary" checked={quizFileIds.includes(file.id)}
                          onChange={event => {
                            const checked = event.target.checked;
                            setQuizFileIds(ids => checked ? [...(ids ?? []), file.id] : (ids ?? []).filter(id => id !== file.id));
                          }} />
                        <bdi className="break-all">{file.name}</bdi>
                      </label>
                    ))}
                  </fieldset>
                ))}
              </div>
            </fieldset>
            <label className="flex flex-col gap-1 text-xs font-semibold text-text-secondary">
              {examSetup ? `Number of questions (min. ${MIN_EXAM_QUESTIONS})` : "Number of questions"}
              {examSetup ? <input required type="number" step="1" min={MIN_EXAM_QUESTIONS} value={examCount} onChange={event => setExamCount(event.target.value)}
                className="w-28 rounded-lg border border-border bg-background px-2 py-1.5 text-sm text-text-main" /> : <select value={questionCount} onChange={event => setQuestionCount(Number(event.target.value))}
                className="rounded-lg border border-border bg-background px-2 py-1.5 text-sm text-text-main">
                {Array.from({ length: MAX_QUIZ_QUESTIONS }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
              </select>}
            </label>
            {examSetup && <label className="flex flex-col gap-1 text-xs font-semibold text-text-secondary">
              Duration (minutes)
              <input required type="number" min="1" step="1" value={minutes} onChange={event => setMinutes(event.target.value)}
                className="w-28 rounded-lg border border-border bg-background px-2 py-1.5 text-sm text-text-main" />
            </label>}
            <button type="submit" disabled={isPending || (examSetup
              ? selectedPdfs.length < MIN_EXAM_FILES || !Number.isSafeInteger(+examCount) || +examCount < MIN_EXAM_QUESTIONS || !Number.isSafeInteger(+minutes) || +minutes < 1
              : !selectedPdfs.length)} className="rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-on-primary disabled:opacity-50">{examSetup ? "Start" : "Start quiz"}</button>
            <button type="button" onClick={() => setQuizFileIds(null)} className="px-2 py-2 text-sm text-text-secondary">Cancel</button>
          </form>
        )}
        <form
          onSubmit={(event) => {
            event.preventDefault();
            sendMessage();
          }}
          className="mx-auto flex w-full max-w-4xl items-end gap-2 rounded-2xl border border-border bg-surface p-2 shadow-(--sg-card-shadow) focus-within:border-primary/45"
        >
          <textarea
            dir={chatDirection(draft)}
            value={draft}
            onChange={(event) => setDraft(event.target.value.slice(0, 10_000))}
            onKeyDown={handleComposerKeyDown}
            rows={1}
            maxLength={10_000}
            placeholder={activeChapter ? `Ask anything about ${activeChapter.name}…` : `Ask anything about ${subjectName}…`}
            aria-label="Message AI Study Helper"
            className="max-h-32 min-h-10 min-w-0 flex-1 resize-none bg-transparent px-2.5 py-2 text-sm leading-5 text-text-main outline-none placeholder:text-text-muted"
          />
          <button
            type="submit"
            disabled={isPending || !draft.trim()}
            aria-label="Send message"
            title="Send message"
            className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-r from-primary-action-start to-primary-action-end text-on-primary transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? <LoaderCircle aria-hidden="true" className="size-4 animate-spin" /> : <ArrowUp aria-hidden="true" className="size-[18px]" />}
          </button>
        </form>
      </div>
    </div>
  );
}
