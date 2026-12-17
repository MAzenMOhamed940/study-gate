"use client";

import { useRef, useState } from "react";
import { Upload } from "lucide-react";

export default function UploadMaterialForm({ pending, onUpload }: {
  pending: boolean; onUpload: (data: FormData) => Promise<boolean>;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [name, setName] = useState("");
  function clear() {
    setFile(null);
    if (input.current) input.current.value = "";
  }
  return <form className="space-y-2" onSubmit={async event => {
    event.preventDefault();
    if (!file || !name.trim() || pending) return;
    const data = new FormData();
    data.set("file", file);
    data.set("name", name.trim());
    if (await onUpload(data)) clear();
  }}>
    <input hidden ref={input} type="file" accept="application/pdf,image/*,video/*" onChange={e => {
      const selected = e.target.files?.[0];
      if (selected) { setFile(selected); setName(selected.name); }
    }}/>
    {file ? <>
      <label className="block text-xs text-text-secondary">Material name<input required value={name} onChange={e => setName(e.target.value)}
        className="mt-1 w-full rounded border border-border bg-input-bg p-2 text-text-main"/></label>
      <div className="flex justify-end gap-3 text-xs">
        <button type="button" disabled={pending} onClick={clear}>Cancel</button>
        <button disabled={pending || !name.trim()} className="rounded bg-primary-dark px-3 py-2 text-on-primary">{pending ? "Uploading…" : "Upload"}</button>
      </div>
    </> : <button type="button" disabled={pending} onClick={() => input.current?.click()}
      className="flex h-9 w-full items-center justify-center gap-2 rounded-lg border border-border bg-surface text-xs font-semibold text-primary">
      <Upload size={14}/> Upload material
    </button>}
  </form>;
}
