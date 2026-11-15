import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { createRevalidateHandler, createFixedWindowRateLimiter } from "@/lib/api/revalidate/handler.mjs";

const dynamicPagePaths = new Set(["/product/[slug]", "/solution/[slug]", "/news/[slug]"]);

async function invalidate(target: { tags: string[]; paths: string[] }) {
  for (const tag of target.tags) revalidateTag(tag, { expire: 0 });
  for (const path of target.paths) {
    if (dynamicPagePaths.has(path)) revalidatePath(path, "page");
    else revalidatePath(path);
  }
}

const handler = createRevalidateHandler({
  rateLimiter: createFixedWindowRateLimiter(),
  invalidate,
});

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const result = await handler({ authorization: request.headers.get("authorization"), body });
  return NextResponse.json(result.body, { status: result.status });
}
