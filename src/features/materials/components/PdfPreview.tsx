"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy, PDFDocumentLoadingTask, RenderTask } from "pdfjs-dist";
import { loadPdf } from "./pdfSource";

export default function PdfPreview({ url, name }: { url: string; name: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    let task: PDFDocumentLoadingTask | undefined;
    async function load() {
      task = await loadPdf(url, controller.signal);
      if (controller.signal.aborted) { await task.destroy(); return; }
      const document = await task.promise;
      if (!controller.signal.aborted) setPdf(document);
    }
    load().catch(reason => {
      if (!controller.signal.aborted) setError(reason instanceof Error ? reason.message : "Could not load this PDF.");
    });
    return () => { controller.abort(); void task?.destroy(); };
  }, [url]);

  useEffect(() => {
    if (!pdf || !canvas.current) return;
    const target = canvas.current;
    let cancelled = false;
    let rendering: RenderTask | undefined;
    async function draw(document: PDFDocumentProxy) {
      const page = await document.getPage(pageNumber);
      if (cancelled) return;
      const size = page.getViewport({ scale: 1 });
      const scale = Math.min(2, 2200 / Math.max(size.width, size.height));
      const viewport = page.getViewport({ scale });
      target.width = Math.ceil(viewport.width);
      target.height = Math.ceil(viewport.height);
      rendering = page.render({ canvas: target, viewport });
      await rendering.promise;
    }
    draw(pdf).catch(() => { if (!cancelled) setError("Could not render this PDF page."); });
    return () => { cancelled = true; rendering?.cancel(); };
  }, [pdf, pageNumber]);

  return <>
    <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-2 text-xs text-text-secondary">
      <div className="flex items-center gap-3">
        <button disabled={!pdf || pageNumber <= 1} onClick={() => setPageNumber(n => n - 1)} className="text-primary disabled:opacity-40">Previous</button>
        <span aria-live="polite">{pdf ? `Page ${pageNumber} of ${pdf.numPages}` : "PDF"}</span>
        <button disabled={!pdf || pageNumber >= pdf.numPages} onClick={() => setPageNumber(n => n + 1)} className="text-primary disabled:opacity-40">Next</button>
      </div>
      <a href={url} download={name} className="font-semibold text-primary">Download PDF</a>
    </div>
    <div className="min-h-0 flex-1 overflow-auto bg-surface-secondary p-2">
      {error ? <p role="alert" className="p-3 text-sm text-error">{error}</p> :
        !pdf ? <p role="status" className="p-3 text-sm text-text-secondary">Loading PDF…</p> : null}
      <canvas ref={canvas} hidden={!pdf || !!error} aria-label={`${name}, page ${pageNumber}`} className="mx-auto h-auto max-w-full"/>
    </div>
  </>;
}
