import { z } from "zod";

export const letters = ["A", "B", "C", "D"] as const;
export const MAX_QUIZ_QUESTIONS = 10;
export const QUIZ_TEXT_BUDGET = 180_000;
export const letterSchema = z.enum(letters);
export type Letter = z.infer<typeof letterSchema>;

export const quizSchema = z.object({
  quiz_id: z.number().int().positive(),
  questions: z.array(z.object({
    id: z.string().min(1),
    question: z.string().min(1),
    options: z.record(letterSchema, z.string().min(1)),
  })).min(1),
});

export const gradeSchema = z.object({
  score: z.number().int().nonnegative(),
  total: z.number().int().positive(),
  details: z.array(z.object({
    question_id: z.string(),
    is_correct: z.boolean(),
    correct_answer: letterSchema,
    explanation: z.string(),
  })),
});

export type ApiQuiz = z.infer<typeof quizSchema>;
export type StudyQuiz = {
  questions: (ApiQuiz["questions"][number] & { quizId: number })[];
  complete: boolean;
};
export type QuizGrade = z.infer<typeof gradeSchema>;
