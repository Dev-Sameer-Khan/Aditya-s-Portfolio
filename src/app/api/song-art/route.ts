import { NextRequest } from "next/server";
import fs from "fs/promises";
import path from "path";

export async function GET(req: NextRequest) {
  const file = req.nextUrl.searchParams.get("file");
  if (!file) {
    return new Response("Missing file", { status: 400 });
  }

  // Base directory containing image assets  
  const baseDir = path.join(process.cwd(), "src", "app", "Songs");
  // Normalize and prevent path traversal
  const resolved = path.join(baseDir, file);
  if (!resolved.startsWith(baseDir)) {
    return new Response("Invalid path", { status: 400 });
  }

  try {
    const data = await fs.readFile(resolved);
    
    // Determine content type based on file extension
    const ext = path.extname(file).toLowerCase();
    let contentType = "image/jpeg"; // default
    
    switch (ext) {
      case ".jpg":
      case ".jpeg":
        contentType = "image/jpeg";
        break;
      case ".png":
        contentType = "image/png";
        break;
      case ".webp":
        contentType = "image/webp";
        break;
      case ".gif":
        contentType = "image/gif";
        break;
    }

    // Convert Node.js Buffer -> ArrayBuffer
    const arrayBuffer = data.buffer.slice(
      data.byteOffset,
      data.byteOffset + data.byteLength
    );

    return new Response(arrayBuffer as ArrayBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (err) {
    console.error("Error reading song art file:", err);
    return new Response("Not found", { status: 404 });
  }
}
