import { getAccessToken } from "@/lib/utlis";

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  if (!/^\d+$/.test(id)) return new Response(null, { status: 400 });

  const token = await getAccessToken();
  if (!token) return new Response(null, { status: 401 });
  const headers = new Headers({ Authorization: `Bearer ${token}` });
  const range = request.headers.get("range");
  if (range) headers.set("Range", range);
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "");
  const file = await fetch(`${baseUrl}/materials/${id}/file`, {
    headers, cache: "no-store", signal: request.signal,
  });

  // Return preview bytes as JSON so download handlers cannot intercept an inline PDF request.
  if (file.ok && new URL(request.url).searchParams.get("preview") === "1") {
    const bytes = Buffer.from(await file.arrayBuffer());
    return Response.json({ base64: bytes.toString("base64") }, {
      headers: { "Cache-Control": "private, no-store" },
    });
  }
  const responseHeaders = new Headers({
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
    "Content-Security-Policy": "frame-ancestors 'self'; object-src 'self'",
  });
  for (const name of ["content-type", "accept-ranges", "content-range"]) {
    const value = file.headers.get(name);
    if (value) responseHeaders.set(name, value);
  }
  const mime = file.headers.get("content-type")?.split(";")[0].trim().toLowerCase() ?? "";
  const inline = /^(application\/pdf|image\/(png|jpeg|webp|gif|avif)|video\/[\w.+-]+)$/.test(mime);
  responseHeaders.set("Content-Disposition", inline ? "inline" : "attachment");
  return new Response(file.body, { status: file.status, headers: responseHeaders });
}
