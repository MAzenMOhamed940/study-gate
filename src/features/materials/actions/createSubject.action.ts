"use server";

import { revalidatePath } from "next/cache";

import { createSubjectInApi } from "../services/subjects.server";
import { WorkspaceApiError } from "../services/study-api.server";
import { createSubjectSchema, type Subject } from "../schemas/subject.schema";

export type CreateSubjectActionState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "success"; subject: Subject };

export async function createSubjectAction(
  _previousState: CreateSubjectActionState,
  formData: FormData,
): Promise<CreateSubjectActionState> {
  const parsed = createSubjectSchema.safeParse({ name: formData.get("name") });

  if (!parsed.success) {
    return { status: "error", message: parsed.error.issues[0]?.message ?? "Enter a subject name." };
  }

  try {
    const subject = await createSubjectInApi(parsed.data.name);
    revalidatePath("/materials");
    return { status: "success", subject };
  } catch (error) {
    return {
      status: "error",
      message:
        error instanceof WorkspaceApiError
          ? error.message
          : "We could not create this subject. Please try again.",
    };
  }
}
