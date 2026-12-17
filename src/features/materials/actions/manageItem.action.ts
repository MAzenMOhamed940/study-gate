"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requestApi, errorMessage } from "../services/study-api.server";

const resource = z.enum(["subjects", "chapters", "materials"]);
export type Resource = z.infer<typeof resource>;

export async function manageItemAction(kind: Resource, id: number, subjectId: number,
  change: { action: "rename"; name: string } | { action: "delete" }) {
  const parsed = z.discriminatedUnion("action", [
    z.object({ action: z.literal("delete") }),
    z.object({ action: z.literal("rename"), name: z.string().trim().min(1) }),
  ]).safeParse(change);
  if (!resource.safeParse(kind).success || !parsed.success ||
      ![id, subjectId].every(value => Number.isSafeInteger(value) && value > 0)) {
    return { ok: false, message: "Invalid item or name." };
  }
  try {
    const update = parsed.data;
    const options: RequestInit = update.action === "delete" ? { method: "DELETE" } : {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: update.name }),
    };
    const response = await requestApi(`/${kind}/${id}`, options);
    if (!response.ok) {
      const body = await response.json().catch(() => null);
      return { ok: false, message: errorMessage(body, "Could not save the change.") };
    }
    if (kind === "subjects") revalidatePath("/materials");
    revalidatePath(`/materials/${subjectId}`);
    return { ok: true, message: update.action === "delete" ? "Item deleted." : "Name updated." };
  } catch {
    return { ok: false, message: "Could not reach StudyGate. Try again." };
  }
}
