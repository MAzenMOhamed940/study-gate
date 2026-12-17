"use server";

import { revalidatePath } from "next/cache";
import { getAccessToken } from "@/lib/utlis";
import { createAndLinkProject, readLinkedProject, StudyAiApiError } from "@/features/materials/services/ai-project.server";

export async function linkAiProjectAction() {
  const token = await getAccessToken();
  if (!token) return "Please log in again.";
  try {
    if (await readLinkedProject(token) === null) await createAndLinkProject(token);
    revalidatePath("/settings");
    return "";
  } catch (error) {
    return error instanceof StudyAiApiError ? error.message : "Could not connect your AI workspace.";
  }
}
