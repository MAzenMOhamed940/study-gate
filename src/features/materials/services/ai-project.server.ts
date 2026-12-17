import "server-only";

import { getAccessToken } from "@/lib/utlis";

export function aiBaseUrl() {
  const base = process.env.NEXT_PUBLIC_AI_BASE_URL?.replace(/\/+$/, "");
  if (!base) throw new Error("Missing AI service URL.");
  return base.endsWith("/api/v1") ? base : `${base}/api/v1`;
}

export class StudyAiApiError extends Error {}

function projectId(value: unknown) {
  if ((typeof value === "string" || typeof value === "number") && String(value).trim()) {
    return String(value).trim();
  }
  throw new StudyAiApiError("Your account has no linked AI project.");
}

function backendUrl() {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "");
  if (!base) throw new StudyAiApiError("Missing StudyGate service URL.");
  return base;
}

export async function readLinkedProject(accessToken: string) {
  if (!accessToken) throw new StudyAiApiError("Please log in again.");
  const response = await fetch(backendUrl() + "/auth/currentUser", {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store", signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new StudyAiApiError(`Could not read your account (HTTP ${response.status}).`);
  const value = (await response.json()).ai_project_id;
  return value === null ? null : projectId(value);
}

export async function accountProjectId() {
  const token = await getAccessToken();
  if (!token) throw new StudyAiApiError("Please log in again.");
  return projectId(await readLinkedProject(token));
}

// Called once after a successful registration. Chat and uploads only read the saved ID.
export async function createAndLinkProject(token: string) {
  const created = await fetch(aiBaseUrl() + "/projects", {
    method: "POST", cache: "no-store", signal: AbortSignal.timeout(30000),
  });
  if (!created.ok) throw new StudyAiApiError(`AI project creation failed (HTTP ${created.status}).`);
  const project = await created.json();
  const id = project.project_id;
  if (!Number.isSafeInteger(id) || id <= 0) throw new StudyAiApiError("The AI service did not return a valid project ID.");
  const saved = await fetch(backendUrl() + "/users/ai-project", {
    method: "PATCH", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ ai_project_id: id }),
    cache: "no-store", signal: AbortSignal.timeout(15000),
  });
  if (!saved.ok) throw new StudyAiApiError(`StudyGate could not save the AI project (HTTP ${saved.status}).`);
  if (await readLinkedProject(token) !== String(id)) {
    throw new StudyAiApiError("StudyGate did not return the project linked during signup.");
  }
}
