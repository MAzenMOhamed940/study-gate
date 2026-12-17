"use server";

import { createAndLinkProject, StudyAiApiError } from "@/features/materials/services/ai-project.server";
import { signupSchema, type SignupFormValues } from "../schemas/signup.schema";

type SignupActionResult = {
  success: boolean;
  warning?: string;
};

export async function signupAction(
  input: SignupFormValues,
): Promise<SignupActionResult> {
  const parsedInput = signupSchema.safeParse(input);

  if (!parsedInput.success) {
    return { success: false };
  }

  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "");

  if (!apiBaseUrl) {
    return { success: false };
  }

  try {
    const response = await fetch(`${apiBaseUrl}/auth/student/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(parsedInput.data),
    });

    if (!response.ok) return { success: false };
    try {
      const registered = await response.json().catch(() => null);
      let token = registered?.access_token;
      if (!token) {
        const { email, password } = parsedInput.data;
        const login = await fetch(apiBaseUrl + "/auth/login", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }), cache: "no-store",
          signal: AbortSignal.timeout(15000),
        });
        if (login.ok) token = (await login.json()).access_token;
      }
      if (typeof token !== "string" || !token) throw new StudyAiApiError("Could not authenticate the new account to link its AI project.");
      await createAndLinkProject(token);
      return { success: true };
    } catch (error) {
      const detail = error instanceof StudyAiApiError ? error.message : "Could not complete AI setup.";
      return { success: true, warning: `Account created. ${detail}` };
    }
  } catch {
    return { success: false };
  }
}
