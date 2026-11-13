import { timingSafeEqual } from "node:crypto";
import { draftMode } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const previewablePath = /^\/(product|news)\/[a-z0-9-]+$/;

function matchesSecret(provided: string | null, expected: string): boolean {
  if (!provided) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function GET(request: NextRequest) {
  const expected = process.env.PREVIEW_SECRET;
  const secret = request.nextUrl.searchParams.get("secret");
  const path = request.nextUrl.searchParams.get("url");
  const status = request.nextUrl.searchParams.get("status");
  if (!expected) return NextResponse.json({ error: "Preview is not configured." }, { status: 503 });
  if (!matchesSecret(secret, expected)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  if (!path || !previewablePath.test(path)) return NextResponse.json({ error: "Invalid preview URL." }, { status: 400 });

  const mode = await draftMode();
  if (status === "published") mode.disable();
  else mode.enable();
  return NextResponse.redirect(new URL(path, request.url));
}
