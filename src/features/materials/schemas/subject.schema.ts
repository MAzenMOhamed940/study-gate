import { z } from "zod";

export const createSubjectSchema = z.object({
  name: z.string().trim().min(1, "Enter a subject name."),
});

export const subjectSchema = z
  .object({
    card_id: z.number().int().positive(),
    name: z.string().trim().min(1),
  })
  .passthrough();

export type Subject = Pick<
  z.infer<typeof subjectSchema>,
  "card_id" | "name"
>;
