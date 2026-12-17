import { z } from "zod";

export const signupSchema = z
  .object({
    first_name: z
      .string()
      .trim()
      .min(1, "First name is required")
      .max(60, "First name is too long"),

    last_name: z
      .string()
      .trim()
      .min(1, "Last name is required")
      .max(60, "Last name is too long"),

    age: z
      .number({ error: "Age is required" })
      .int("Age must be a whole number")
      .min(1, "Age must be at least 1")
      .max(120, "Please enter a valid age"),

    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .email("Please enter a valid email address"),

    password: z.string().min(8, "Password must be at least 8 characters"),
  });

export type SignupFormValues = z.infer<typeof signupSchema>;
