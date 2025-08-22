import { NextRequest } from "next/server";
import path from "path";
import { promises as fs } from "fs";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const file = url.searchParams.get("file");
  if (!file) {
    return new Response("Missing file", { status: 400 });
  }

  // Base directory containing audio assets
  const baseDir = path.join(process.cwd(), "src", "app", "Songs");
  // Normalize and prevent path traversal
  const resolved = path.join(baseDir, file);
  if (!resolved.startsWith(baseDir)) {
    return new Response("Invalid path", { status: 400 });
  }

  try {
    const data = await fs.readFile(resolved);
    return new Response(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (e) {
    return new Response("Not found", { status: 404 });
  }
}


