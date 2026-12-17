"use client";

import { useActionState } from "react";
import { linkAiProjectAction } from "../actions/linkAiProject.action";

export default function LinkAiProject() {
  const [error, action, pending] = useActionState(linkAiProjectAction, "");
  return <form action={action} className="mt-3">
    <button disabled={pending} className="rounded-lg bg-primary-dark px-3 py-2 text-sm font-semibold text-on-primary">
      {pending ? "Connecting…" : "Connect AI workspace"}
    </button>
    {error && <p role="alert" className="mt-2 text-sm text-error">{error}</p>}
  </form>;
}
