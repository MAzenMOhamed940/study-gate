import "server-only";

import { WorkspaceApiError, errorMessage, readPayload, requestApi, unwrapList, unwrapRecord } from "./study-api.server";
import { subjectSchema, type Subject } from "../schemas/subject.schema";
import type { WorkspaceChapter, WorkspaceMaterial } from "../schemas/workspace.schema";

function normalizeSubject(payload: unknown): Subject | null {
  const unwrapped = unwrapRecord(payload, ["subject", "data"]);
  const parsed = subjectSchema.safeParse(unwrapped);
  if (!parsed.success) return null;
  return { card_id: parsed.data.card_id, name: parsed.data.name };
}

function normalizeChapter(
  payload: unknown,
  fallbackName?: string,
): Omit<WorkspaceChapter, "materials"> | null {
  let unwrapped = payload;
  for (let depth = 0; depth < 3; depth += 1) {
    if (!unwrapped || typeof unwrapped !== "object" || Array.isArray(unwrapped)) break;
    const record = unwrapped as Record<string, unknown>;
    const nested = record.chapter ?? record.data;
    if (!nested || nested === unwrapped) break;
    unwrapped = nested;
  }
  if (!unwrapped || typeof unwrapped !== "object" || Array.isArray(unwrapped)) return null;

  const record = unwrapped as Record<string, unknown>;
  const rawId = record.id ?? record.chapter_id ?? record.chapterId;
  const id = typeof rawId === "number" ? rawId : typeof rawId === "string" ? Number(rawId) : NaN;
  const rawName = record.name ?? record.chapter_name ?? record.chapterName ?? record.title;
  const name = typeof rawName === "string" && rawName.trim() ? rawName.trim() : fallbackName?.trim();
  if (!Number.isSafeInteger(id) || id <= 0 || !name) return null;
  return { id, name };
}

function normalizeMaterial(payload: unknown): WorkspaceMaterial | null {
  const unwrapped = unwrapRecord(payload, ["material", "data"]);
  if (!unwrapped || typeof unwrapped !== "object") return null;
  const record = unwrapped as Record<string, unknown>;
  const rawId = record.id ?? record.material_id ?? record.materialId ?? record.file_id;
  const rawName = record.name ?? record.filename ?? record.file_name ?? record.fileName ?? record.original_name;
  if ((typeof rawId !== "string" && typeof rawId !== "number") || typeof rawName !== "string") {
    return null;
  }
  const kind = record.type;
  const rawMime = kind === "PDF" ? "application/pdf" : record.mime_type ?? record.mimeType ?? ({
    IMAGE: "image/*", VIDEO: "video/*",
  } as Record<string, string>)[String(kind)];
  const rawSize = record.size ?? record.file_size;
  const url = `/api/materials/${encodeURIComponent(String(rawId))}/file`;
  return {
    id: String(rawId),
    name: rawName,
    url,
    mimeType: typeof rawMime === "string" ? rawMime : null,
    size: typeof rawSize === "number" ? rawSize : null,
  };
}

export async function getSubjectWorkspace(cardId: number): Promise<{
  subject: Subject | null;
  chapters: WorkspaceChapter[];
  error: string | null;
}> {
  try {
    const [subjectResponse, chaptersResponse] = await Promise.all([
      requestApi(`/subjects/${cardId}`),
      requestApi(`/chapters?subjectId=${cardId}`),
    ]);
    const [subjectPayload, chaptersPayload] = await Promise.all([
      readPayload(subjectResponse),
      readPayload(chaptersResponse),
    ]);

    if (!subjectResponse.ok) {
      throw new WorkspaceApiError(errorMessage(subjectPayload, "We could not open this subject."));
    }
    if (!chaptersResponse.ok) {
      throw new WorkspaceApiError(errorMessage(chaptersPayload, "We could not load this subject's chapters."));
    }

    const subject = normalizeSubject(subjectPayload);
    const chapterEntries = unwrapList(chaptersPayload, ["chapters", "data", "items"]);
    if (!subject || subject.card_id !== cardId || !chapterEntries) {
      throw new WorkspaceApiError("The subject workspace returned an unexpected response.");
    }

    const chapterRecords = chapterEntries.map((entry) => normalizeChapter(entry));
    if (chapterRecords.some((chapter) => chapter === null)) {
      throw new WorkspaceApiError("Some chapter details could not be read.");
    }
    const normalizedChapters = chapterRecords.filter(
      (chapter): chapter is NonNullable<typeof chapter> => chapter !== null,
    );

    const materialErrors: string[] = [];
    const chaptersWithMaterials = await Promise.all(
      normalizedChapters.map(async (chapter) => {
        try {
          const response = await requestApi(`/materials?chapterId=${chapter.id}`);
          const payload = await readPayload(response);

          // Some APIs return 404 instead of an empty list for chapters without materials.
          if (response.status === 404) return { ...chapter, materials: [] };
          if (!response.ok) {
            throw new WorkspaceApiError(errorMessage(payload, `We could not load materials for ${chapter.name}.`));
          }

          const entries = unwrapList(payload, ["materials", "data", "items"]);
          if (!entries) throw new WorkspaceApiError("The materials service returned an unexpected response.");
          const materials = entries.map(normalizeMaterial);
          if (materials.some((material) => material === null)) {
            throw new WorkspaceApiError("Some material details could not be read.");
          }
          return { ...chapter, materials: materials as WorkspaceMaterial[] };
        } catch (error) {
          materialErrors.push(
            error instanceof WorkspaceApiError
              ? error.message
              : `We could not load materials for ${chapter.name}.`,
          );
          // Keep the chapter visible even when loading its materials fails.
          return { ...chapter, materials: [] };
        }
      }),
    );

    return {
      subject,
      chapters: chaptersWithMaterials,
      error: materialErrors[0] ?? null,
    };
  } catch (error) {
    return {
      subject: null,
      chapters: [],
      error:
        error instanceof WorkspaceApiError
          ? error.message
          : "We could not load this subject workspace. Please try again.",
    };
  }
}

export async function createChapterInApi(name: string, subject_id: number) {
  const response = await requestApi("/chapters", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, subject_id }),
  });
  const payload = await readPayload(response);
  if (!response.ok) {
    throw new WorkspaceApiError(errorMessage(payload, "We could not create this chapter."));
  }
  const createdChapter = normalizeChapter(payload, name);
  if (createdChapter) return createdChapter;

  // Some create endpoints return only a success message. Read the chapter list
  // back so the UI still receives the real server-generated chapter ID.
  const listResponse = await requestApi(`/chapters?subjectId=${subject_id}`);
  const listPayload = await readPayload(listResponse);
  if (!listResponse.ok) {
    throw new WorkspaceApiError(errorMessage(listPayload, "The chapter was created, but could not be loaded."));
  }
  const entries = unwrapList(listPayload, ["chapters", "data", "items"]);
  if (!entries) throw new WorkspaceApiError("The chapter was created, but its details could not be loaded.");
  const matchingChapter = entries
    .map((entry) => normalizeChapter(entry))
    .filter((chapter): chapter is NonNullable<typeof chapter> => chapter !== null)
    .filter((chapter) => chapter.name.toLocaleLowerCase() === name.toLocaleLowerCase())
    .at(-1);
  if (!matchingChapter) {
    throw new WorkspaceApiError("The chapter was created, but its details could not be loaded.");
  }
  return matchingChapter;
}

export async function createMaterialInApi(
  chapterId: number,
  file: File,
  name: string,
  type: "PDF" | "IMAGE" | "VIDEO",
): Promise<WorkspaceMaterial> {
  const body = new FormData();
  body.set("chapter_id", String(chapterId));
  body.set("name", name);
  body.set("type", type);
  body.set("file", file, file.name);
  const response = await requestApi("/materials", { method: "POST", body });
  const payload = await readPayload(response);
  if (!response.ok) {
    throw new WorkspaceApiError(errorMessage(payload, "We could not upload this material."));
  }
  const material = normalizeMaterial(payload);
  if (!material) throw new WorkspaceApiError("The material was uploaded, but its details were not returned.");
  return material;
}
