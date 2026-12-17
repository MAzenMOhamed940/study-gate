import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const loginApiResponseSchema = z.object({
  message: z.string().optional(),
  access_token: z.string().min(1),
  user: z.object({
    id: z.union([z.string(), z.number()]),
    first_name: z.string().min(1),
    last_name: z.string().min(1),
    email: z.string().email(),
    role: z.string().optional(),
  }),
});
