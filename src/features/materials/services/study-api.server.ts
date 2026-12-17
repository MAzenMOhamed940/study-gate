import "server-only";
import { getAccessToken } from "@/lib/utlis";

const REQUEST_TIMEOUT_MS = 20_000;

export class WorkspaceApiError extends Error {}

function getApiBaseUrl() {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "");
  if (!baseUrl) throw new WorkspaceApiError("The StudyGate API is not configured.");
  return baseUrl;
}

async function getToken() {
  const token = await getAccessToken();
  if (!token) throw new WorkspaceApiError("Your session has expired. Please log in again.");
  return token;
}

export async function requestApi(path: string, init: RequestInit = {}) {
  const token = await getToken();
  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${token}`);

  return fetch(`${getApiBaseUrl()}${path}`, {
    ...init,
    headers,
    cache: "no-store",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
}

export async function readPayload(response: Response): Promise<unknown> {
  return response.json().catch(() => null);
}

export function errorMessage(payload: unknown, fallback: string) {
  if (!payload || typeof payload !== "object") return fallback;
  const record = payload as Record<string, unknown>;
  for (const key of ["message", "detail", "error"]) {
    const value = record[key];
    if (typeof value === "string" && value.trim()) return value;
    if (Array.isArray(value) && value.length) return String(value[0]);
  }
  return fallback;
}

export function unwrapRecord(payload: unknown, keys: string[]) {
  if (!payload || typeof payload !== "object") return payload;
  const record = payload as Record<string, unknown>;
  for (const key of keys) if (key in record) return record[key];
  return payload;
}

export function unwrapList(payload: unknown, keys: string[]) {
  if (Array.isArray(payload)) return payload;
  if (!payload || typeof payload !== "object") return null;
  const record = payload as Record<string, unknown>;
  for (const key of keys) if (Array.isArray(record[key])) return record[key] as unknown[];
  return null;
}

