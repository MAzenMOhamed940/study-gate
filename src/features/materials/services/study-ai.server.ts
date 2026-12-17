import "server-only";

import { accountProjectId, aiBaseUrl, StudyAiApiError } from "./ai-project.server";

const REQUEST_TIMEOUT_MS = 35_000;

export { StudyAiApiError };

async function readError(response: Response) {
  const payload: unknown = await response.json().catch(() => null);
  if (payload && typeof payload === "object") {
    const record = payload as Record<string, unknown>;
    for (const key of ["detail", "message", "error"]) {
      if (typeof record[key] === "string" && record[key]) return record[key] as string;
    }
  }
  return "The AI service could not complete that request. Please try again.";
}

export async function uploadMaterialToStudyAi(cardId: number, file: File, conversationId: string | null) {
  const projectId = await accountProjectId();
  const body = new FormData();
  body.set("file", file, file.name);
  body.set("card_id", String(cardId));
  if (conversationId) body.set("conversation_id", conversationId);

  const response = await fetch(`${aiBaseUrl()}/board/upload/${encodeURIComponent(projectId)}`, {
    method: "POST",
    body,
    cache: "no-store",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!response.ok) throw new StudyAiApiError(await readError(response));
  const payload: unknown = await response.json().catch(() => null);
  if (!payload || typeof payload !== "object") return { conversationId: null as string | null };

  const record = payload as Record<string, unknown>;
  if (Array.isArray(record.results) && record.results.some(result => result?.status === "failed")) {
    throw new StudyAiApiError("Document indexing failed.");
  }
  const value = record.conversation_id ?? record.session_id;
  return { conversationId: typeof value === "string" ? value : null };
}

export async function postStudyAi(path: string, body: object, timeout = REQUEST_TIMEOUT_MS) {
  const response = await fetch(aiBaseUrl() + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(timeout),
  }).catch((error: unknown) => {
    if (error instanceof Error && error.name === "TimeoutError") {
      const operation = path.startsWith("/quiz/generate/") ? "Question generation" :
        path.startsWith("/chat/") ? "The study assistant" : "The quiz service";
      throw new StudyAiApiError(operation + " timed out. Please try again.");
    }
    throw error;
  });
  if (!response.ok) throw new StudyAiApiError(await readError(response));
  return response.json();
}

export async function askStudyAi(input: {
  cardId: number;
  conversationId: string | null;
  question: string;
  topic: string | null;
}) {
  const projectId = await accountProjectId();
  const response = await postStudyAi("/chat/" + encodeURIComponent(projectId), {
    card_id: input.cardId,
    action: "chat",
    question: input.question,
    conversation_id: input.conversationId,
    stream: false,
    topic: input.topic,
  });
  if (typeof response?.answer !== "string" || !response.answer.trim()) {
    throw new StudyAiApiError("The AI service returned an empty response.");
  }
  return {
    answer: response.answer as string,
    conversationId: typeof response.conversation_id === "string" ? response.conversation_id as string : input.conversationId,
  };
}
