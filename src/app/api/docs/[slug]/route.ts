import { readFile } from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";

/**
 * Gated project documents.
 *
 * The PDFs live in /private-docs, outside /public, so Vercel never serves
 * them as static files. The only way to the bytes is through this route,
 * which requires the passcode. A wrong or missing code returns 401 and no
 * file content at all.
 */
// Set DOC_PASSCODE in the host environment (see .env.example). If it is unset,
// every request is rejected, so the documents can never be opened by accident.
const PASSCODE = process.env.DOC_PASSCODE ?? "";

function codeOk(req: NextRequest) {
  return PASSCODE !== "" && req.nextUrl.searchParams.get("code") === PASSCODE;
}

const GATED_DOCS: Record<string, string> = {
  "rpa-project-ptt": "rpa-project-ptt.pdf",
  "traffic-light-cv": "traffic-light-cv.pdf",
  "intern-elephant-detection": "intern-elephant-detection.pdf",
};

function unauthorized() {
  return NextResponse.json({ ok: false, error: "Invalid passcode" }, { status: 401 });
}

export async function GET(req: NextRequest, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params;
  const file = GATED_DOCS[slug];
  if (!file) return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });

  if (!codeOk(req)) return unauthorized();

  const bytes = await readFile(path.join(process.cwd(), "private-docs", file));
  return new NextResponse(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${file}"`,
      // Never let a proxy or the browser keep a gated document around.
      "Cache-Control": "private, no-store",
    },
  });
}

/** Cheap check used by the passcode dialog before opening the document. */
export async function HEAD(req: NextRequest, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params;
  if (!GATED_DOCS[slug]) return new NextResponse(null, { status: 404 });
  if (!codeOk(req)) return new NextResponse(null, { status: 401 });
  return new NextResponse(null, { status: 200 });
}
