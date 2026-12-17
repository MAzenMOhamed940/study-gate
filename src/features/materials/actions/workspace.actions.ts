"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import {
  createChapterInApi,
  createMaterialInApi,
} from "../services/workspace.server";
import { WorkspaceApiError } from "../services/study-api.server";
import { askStudyAi, StudyAiApiError, uploadMaterialToStudyAi } from "../services/study-ai.server";
import { createChapterSchema, type WorkspaceChapter, type WorkspaceMaterial } from "../schemas/workspace.schema";

const MAX_MATERIAL_SIZE = 10 * 1024 * 1024;
export type CreateChapterResult =
  | { ok: true; chapter: WorkspaceChapter }
  | { ok: false; message: string };

export async function createChapterAction(
  subjectId: number,
  rawName: string,
): Promise<CreateChapterResult> {
  const parsed = createChapterSchema.safeParse({ subjectId, name: rawName });
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Enter a chapter name." };
  }

  try {
    const chapter = await createChapterInApi(parsed.data.name, parsed.data.subjectId);
    revalidatePath(`/materials/${parsed.data.subjectId}`);
    return { ok: true, chapter: { ...chapter, materials: [] } };
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof WorkspaceApiError
          ? error.message
          : "We could not create this chapter. Please try again.",
    };
  }
}

export type UploadMaterialResult =
  | { ok: true; material: WorkspaceMaterial; conversationId: string | null; warning: string | null }
  | { ok: false; message: string };

export async function uploadMaterialAction(
  subject_id: number,
  chapter_id: number,
  formData: FormData,
): Promise<UploadMaterialResult> {
  if (!Number.isSafeInteger(subject_id) || subject_id <= 0 || !Number.isSafeInteger(chapter_id) || chapter_id <= 0) {
    return { ok: false, message: "The selected subject or chapter is invalid." };
  }

  const entry = formData.get("file");
  if (!(entry instanceof File) || entry.size === 0) {
    return { ok: false, message: "Choose a file to upload." };
  }
  if (entry.size > MAX_MATERIAL_SIZE) {
    return { ok: false, message: "Files must be 10 MB or smaller." };
  }
  const type = entry.type === "application/pdf" ? "PDF"
    : entry.type.startsWith("image/") ? "IMAGE"
    : entry.type.startsWith("video/") ? "VIDEO" : null;
  if (!type) return { ok: false, message: "Choose a PDF, image or video." };
  const name = formData.get("name");
  if (typeof name !== "string" || !name.trim()) return { ok: false, message: "Enter a material name." };

  try {
    const material = await createMaterialInApi(chapter_id, entry, name.trim(), type);
    if (type === "VIDEO") {
      revalidatePath(`/materials/${subject_id}`);
      return { ok: true, material, conversationId: null, warning: null };
    }
    let conversationId: string | null = null;
    let warning: string | null = null;

    try {
      const session = z.string().uuid().safeParse(formData.get("conversation_id"));
      const result = await uploadMaterialToStudyAi(subject_id, entry, session.success ? session.data : null);
      conversationId = result.conversationId;
    } catch (error) {
      warning =
        error instanceof StudyAiApiError
          ? `The material was saved, but AI indexing could not finish: ${error.message}`
          : "The material was saved, but AI indexing could not finish. Try again later.";
    }

    revalidatePath(`/materials/${subject_id}`);
    return { ok: true, material, conversationId, warning };
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof WorkspaceApiError
          ? error.message
          : "We could not upload this material. Please try again.",
    };
  }
}


export type StudyMessageResult =
  | { ok: true; answer: string; conversationId: string | null }
  | { ok: false; message: string };

const studyMessageSchema = z.object({
  cardId: z.number().int().positive(),
  conversationId: z.string().uuid().nullable(),
  question: z.string().trim().min(1).max(10_000),
  topic: z.string().trim().max(500).nullable(),
});

export async function sendStudyMessageAction(
  cardId: number,
  conversationId: string | null,
  rawQuestion: string,
  topic: string | null,
): Promise<StudyMessageResult> {
  const parsed = studyMessageSchema.safeParse({
    cardId,
    conversationId,
    question: rawQuestion,
    topic,
  });
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Enter a message to continue." };
  }

  try {
    const result = await askStudyAi(parsed.data);
    return { ok: true, ...result };
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof StudyAiApiError
          ? error.message
          : "The AI Study Helper is unavailable right now. Please try again.",
    };
  }
}

