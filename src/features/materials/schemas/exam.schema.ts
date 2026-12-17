import { z } from "zod";

export const MIN_EXAM_FILES = 3;
export const MIN_EXAM_QUESTIONS = 5;

export const examSettingsSchema = z.object({
  files: z.array(z.string().min(1)).min(MIN_EXAM_FILES).refine(ids => new Set(ids).size === ids.length),
  count: z.coerce.number().int().min(MIN_EXAM_QUESTIONS),
  minutes: z.coerce.number().int().positive().max(Math.floor(Number.MAX_SAFE_INTEGER / 120_000)),
  attempt: z.string().uuid(),
});
