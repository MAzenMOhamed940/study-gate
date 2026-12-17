"use client";

import { Pencil, Trash2 } from "lucide-react";
import { useRef, useState, useTransition } from "react";
import { toast } from "react-toastify";
import { manageItemAction, type Resource } from "../actions/manageItem.action";

export default function ItemControls({ kind, id, subjectId, name }: {
  kind: Resource; id: number; subjectId: number; name: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<"rename" | "delete">("rename");
  const [draft, setDraft] = useState(name);
  const [pending, start] = useTransition();
  function open(action: typeof mode) {
    setMode(action);
    setDraft(name);
    dialog.current?.showModal();
  }
  return <div className="flex shrink-0 items-center text-text-secondary">
    <button type="button" className="rounded p-1.5 hover:text-primary" aria-label={`Rename ${name}`} onClick={() => open("rename")}><Pencil size={14}/></button>
    <button type="button" className="rounded p-1.5 hover:text-error" aria-label={`Delete ${name}`} onClick={() => open("delete")}><Trash2 size={14}/></button>
    <dialog ref={dialog} aria-label={mode === "delete" ? "Confirm deletion" : "Rename item"}
      onCancel={event => { if (pending) event.preventDefault(); }}
      className="fixed inset-0 m-auto w-80 max-w-[90vw] rounded-xl border border-border bg-surface p-5 text-text-main backdrop:bg-black/40">
      <form onSubmit={event => {
        event.preventDefault();
        start(async () => {
          const result = await manageItemAction(kind, id, subjectId, mode === "delete" ? { action: "delete" } : { action: "rename", name: draft });
          if (!result.ok) { toast.error(result.message); return; }
          dialog.current?.close();
          toast.success(result.message);
        });
      }}>
        {mode === "delete" ? <p>Delete <strong>{name}</strong>?</p> :
          <label className="block text-sm font-semibold">New name<input required value={draft} onChange={e => setDraft(e.target.value)}
            className="mt-2 w-full rounded-lg border border-border bg-input-bg p-2 text-text-main" /></label>}
        <div className="mt-4 flex justify-end gap-3 text-sm">
          <button disabled={pending} type="button" onClick={() => dialog.current?.close()}>Cancel</button>
          <button disabled={pending || (mode === "rename" && !draft.trim())} className="rounded-lg bg-primary-dark px-3 py-2 text-on-primary">{mode === "delete" ? "Delete" : "Save"}</button>
        </div>
      </form>
    </dialog>
  </div>;
}
