import "server-only";

import { WorkspaceApiError, errorMessage, readPayload, requestApi, unwrapList, unwrapRecord } from "./study-api.server";
import { subjectSchema, type Subject } from "../schemas/subject.schema";

function toSubject(value: unknown): Subject | null {
  const parsed = subjectSchema.safeParse(value);
  if (!parsed.success) return null;

  return {
    card_id: parsed.data.card_id,
    name: parsed.data.name,
  };
}

export async function getSubjects(): Promise<{
  subjects: Subject[];
  error: string | null;
}> {
  try {
    const response = await requestApi("/subjects");
    const payload = await readPayload(response);

    if (!response.ok) {
      throw new WorkspaceApiError(
        errorMessage(payload, "We could not load your subjects right now."),
      );
    }

    const entries = unwrapList(payload, ["subjects", "data", "items"]);
    if (!entries) {
      throw new WorkspaceApiError("The subjects service returned an unexpected response.");
    }

    const subjects = entries.map(toSubject);
    if (subjects.some((subject) => subject === null)) {
      throw new WorkspaceApiError("Some subject details could not be read.");
    }

    return { subjects: subjects as Subject[], error: null };
  } catch (error) {
    return {
      subjects: [],
      error:
        error instanceof WorkspaceApiError
          ? error.message
          : "We could not load your subjects. Please try again.",
    };
  }
}

export async function createSubjectInApi(name: string): Promise<Subject> {
  const response = await requestApi("/subjects", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  const payload = await readPayload(response);

  if (!response.ok) {
    throw new WorkspaceApiError(
      errorMessage(payload, "We could not create this subject. Please try again."),
    );
  }

  const subject = toSubject(unwrapRecord(payload, ["subject", "data"]));

  if (!subject) {
    throw new WorkspaceApiError("The subject was created, but its details were not returned.");
  }

  return subject;
}
