"use client";

import { useState, useTransition } from "react";
import QuizQuestions from "./QuizQuestions";
import { submitPdfQuizAction } from "../actions/quiz.actions";
import type { Letter, QuizGrade, StudyQuiz } from "../schemas/quiz.schema";

export default function ChatQuiz({ quiz, filename }: { quiz: StudyQuiz; filename: string }) {
  const [answers, setAnswers] = useState<Record<string, Letter>>({});
  const [grade, setGrade] = useState<QuizGrade | null>(null);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  const answered = Object.keys(answers).length;

  return (
    <form className="space-y-5" onSubmit={event => {
      event.preventDefault();
      if (grade || pending || answered !== quiz.questions.length) return;
      setError("");
      startTransition(async () => {
        try {
          const selections = quiz.questions.map(({ quizId, id }) => ({ quizId, id, answer: answers[quizId + ":" + id] }));
          const result = await submitPdfQuizAction(selections, quiz.complete);
          if (result.ok) setGrade(result.grade);
          else setError(result.message);
        } catch { setError("Could not submit. Your selections are saved here. Try again."); }
      });
    }}>
      <header>
        <h3 className="font-bold text-text-main">Practice quiz</h3>
        <p dir="auto" className="break-words text-start text-xs text-text-secondary">{filename}</p>
      </header>
      {grade && <p role="status" className="rounded-lg bg-soft-blue p-3 font-semibold text-primary">Your score: {grade.score} / {grade.total}</p>}
      <QuizQuestions quiz={quiz} answers={answers} grade={grade} locked={pending || !!grade} onAnswer={(key, letter) => setAnswers(current => ({ ...current, [key]: letter }))} />
      {error && <p role="alert" className="text-error">{error}</p>}
      {!grade && <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-text-secondary">{answered} of {quiz.questions.length} answered</span>
        <button type="submit" disabled={pending || answered !== quiz.questions.length}
          className="rounded-lg bg-primary px-4 py-2 font-semibold text-on-primary disabled:opacity-50">
          {pending ? "Grading…" : "Submit answers"}
        </button>
      </div>}
    </form>
  );
}
