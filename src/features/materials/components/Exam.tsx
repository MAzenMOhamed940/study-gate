"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Clock, LoaderCircle } from "lucide-react";
import type { Letter, QuizGrade, StudyQuiz } from "../schemas/quiz.schema";
import type { WorkspaceMaterial } from "../schemas/workspace.schema";
import { gradeExam, prepareExam } from "./examRequests";
import QuizQuestions from "./QuizQuestions";

type Attempt = {
  quiz: StudyQuiz;
  deadline: number | null;
  answers: Record<string, Letter>;
  submitted: boolean;
  grade: QuizGrade | null;
};

function persist(key: string, attempt: Attempt) {
  try { sessionStorage.setItem(key, JSON.stringify(attempt)); } catch { /* Storage may be unavailable in private browsing. */ }
}

function restore(key: string, count: number): Attempt | null {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key) ?? "null");
    if (saved?.quiz?.questions?.length === count && saved.answers && (saved.deadline === null || Number.isFinite(saved.deadline))) return saved;
  } catch { /* Start fresh if the stored attempt is unreadable. */ }
  return null;
}

export default function Exam({ cardId, files, count, minutes, storageKey }: {
  cardId: number; files: WorkspaceMaterial[]; count: number; minutes: number; storageKey: string;
}) {
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [status, setStatus] = useState("Preparing your exam…");
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      const saved = restore(storageKey, count);
      if (saved) { setAttempt(saved); return; }
      const quiz = await prepareExam(cardId, files, count, controller.signal, setStatus);
      if (controller.signal.aborted) return;
      const ready = { quiz, deadline: null, answers: {}, submitted: false, grade: null };
      persist(storageKey, ready);
      setAttempt(ready);
    }
    // Start after mount, including under Strict Mode's setup/cleanup replay.
    const task = window.setTimeout(() => {
      load().catch(reason => {
        if (!controller.signal.aborted) setError(reason instanceof Error ? reason.message : "Could not prepare the exam.");
      });
    }, 0);
    return () => { clearTimeout(task); controller.abort(); };
  }, [cardId, files, count, storageKey, retry]);

  if (attempt) return <TimedExam initial={attempt} minutes={minutes} storageKey={storageKey} />;
  return <section className="space-y-3 rounded-2xl border border-border bg-surface p-6">
    {error ? <>
      <p role="alert" className="text-error">{error}</p>
      <button className="font-semibold text-primary" onClick={() => { setError(""); setRetry(n => n + 1); }}>Retry generation</button>
    </> : <>
      <p role="status" className="flex items-center gap-2 font-semibold"><LoaderCircle className="size-4 animate-spin" />{status}</p>
      <p className="text-sm text-text-secondary">Your {minutes}-minute timer starts when the questions are on screen.</p>
    </>}
  </section>;
}

function TimedExam({ initial, minutes, storageKey }: { initial: Attempt; minutes: number; storageKey: string }) {
  const [attempt, setAttempt] = useState(initial);
  const current = useRef(initial);
  const grading = useRef(false);
  const [seconds, setSeconds] = useState(() => initial.deadline === null ? minutes * 60 : Math.max(0, Math.ceil((initial.deadline - Date.now()) / 1000)));
  const [error, setError] = useState("");

  const update = useCallback((patch: Partial<Attempt>) => {
    const next = { ...current.current, ...patch };
    current.current = next;
    persist(storageKey, next);
    setAttempt(next);
  }, [storageKey]);

  const finish = useCallback(async () => {
    const snapshot = current.current;
    if (grading.current || snapshot.grade) return;
    grading.current = true;
    update({ submitted: true });
    setError("");
    try {
      update({ grade: await gradeExam(snapshot.quiz, snapshot.answers) });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not grade the exam.");
    } finally { grading.current = false; }
  }, [update]);

  useEffect(() => {
    if (initial.grade) return;
    function tick() {
      if (current.current.submitted) return;
      let deadline = current.current.deadline;
      if (deadline === null) {
        if (document.visibilityState !== "visible") return;
        deadline = Date.now() + minutes * 60_000;
        update({ deadline });
      }
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSeconds(left);
      if (left === 0) void finish();
    }
    const first = setTimeout(() => { if (initial.submitted) void finish(); else tick(); }, 0);
    const interval = setInterval(tick, 500);
    document.addEventListener("visibilitychange", tick);
    return () => { clearTimeout(first); clearInterval(interval); document.removeEventListener("visibilitychange", tick); };
  }, [finish, initial, minutes, update]);

  const answered = Object.keys(attempt.answers).length;
  const total = attempt.quiz.questions.length;
  return <div className="space-y-4">
    <div className="sticky top-0 z-10 flex items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4 shadow-(--sg-card-shadow)">
      <span className="font-semibold">{attempt.grade ? `Score: ${attempt.grade.score} / ${total}` : `${answered} of ${total} answered`}</span>
      {attempt.submitted ? <span role="status">{attempt.grade ? "Completed" : error ? "Submitted" : "Grading…"}</span> :
        <span role="timer" aria-label="Time remaining" className="flex items-center gap-2 font-semibold tabular-nums text-primary"><Clock className="size-4" />
          {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
        </span>}
    </div>
    <section aria-label="Exam questions" className="space-y-7 rounded-2xl border border-border bg-surface p-4 sm:p-6">
      <QuizQuestions quiz={attempt.quiz} answers={attempt.answers} grade={attempt.grade} locked={attempt.submitted || !attempt.deadline || seconds === 0}
        onAnswer={(key, letter) => {
          const active = current.current;
          if (active.submitted || !active.deadline) return;
          if (Date.now() >= active.deadline) { void finish(); return; }
          update({ answers: { ...active.answers, [key]: letter } });
        }} />
      {!attempt.submitted && <button type="button" onClick={() => void finish()} disabled={!attempt.deadline}
        className="rounded-lg bg-primary px-4 py-2 font-semibold text-on-primary">Submit exam</button>}
      {error && <div role="alert" className="space-y-2 text-error"><p>{error}</p>
        <button type="button" onClick={() => void finish()} className="font-semibold text-primary">Retry grading</button></div>}
    </section>
  </div>;
}
