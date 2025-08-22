import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "src", "data");
const DATA_FILE = path.join(DATA_DIR, "profiles.json");

function cors(headers: HeadersInit = {}) {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    ...headers,
  } as HeadersInit;
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: cors() });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const record = {
      scrapedAt: new Date().toISOString(),
      sourceUrl: body.sourceUrl ?? null,
      name: body.name ?? null,
      level: body.level ?? null,
      title: body.title ?? null,
      education: body.education ?? [],
      initiatives: body.initiatives ?? [],
      projectsWon: body.projectsWon ?? [],
      skills: body.skills ?? [],
      interests: body.interests ?? [],
      raw: body.raw ?? null,
    };

    await fs.mkdir(DATA_DIR, { recursive: true });
    let existing: any[] = [];
    try {
      const buf = await fs.readFile(DATA_FILE, "utf8");
      existing = JSON.parse(buf);
      if (!Array.isArray(existing)) existing = [];
    } catch {}

    existing.push(record);
    await fs.writeFile(DATA_FILE, JSON.stringify(existing, null, 2), "utf8");

    return NextResponse.json({ ok: true }, { headers: cors() });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message ?? "Unknown error" }, { status: 400, headers: cors() });
  }
}


