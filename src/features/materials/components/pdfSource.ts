export async function loadPdf(url: string, signal?: AbortSignal) {
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
  const response = await fetch(`${url}?preview=1`, { cache: "no-store", signal });
  if (!response.ok) throw new Error(`Could not load the file (HTTP ${response.status}).`);
  const { base64 } = await response.json();
  const data = Uint8Array.from(atob(base64), char => char.charCodeAt(0));
  if (!data.length) throw new Error("The stored file is empty.");
  return pdfjs.getDocument({ data });
}

export async function quizPassagesFromPdf(url: string, characterLimit: number) {
  const task = await loadPdf(url);
  try {
    const pdf = await task.promise;
    const passages: string[] = [];
    let remaining = characterLimit;
    for (let n = 1; n <= pdf.numPages && remaining > 0; n++) {
      const page = await pdf.getPage(n);
      const content = await page.getTextContent();
      const text = content.items.map(item => "str" in item ? item.str : "").join(" ").replace(/\s+/g, " ").trim();
      if (text) {
        const excerpt = text.slice(0, remaining);
        passages.push(excerpt);
        remaining -= excerpt.length + 1;
      }
      page.cleanup();
    }
    return passages.join("\n");
  } finally {
    await task.destroy();
  }
}
