import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Next.js 16 Proxy convention (thay thế middleware.ts đã deprecated):
 * - Chặn /studio trừ khi STUDIO_DEMO=1
 * - Gắn X-Robots-Tag: noindex, nofollow cho mọi bản không phải Production (Preview & Development)
 *   và KHÔNG gắn header noindex trên Production (VERCEL_ENV === "production").
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/studio")) {
    if (process.env.STUDIO_DEMO !== "1") {
      const redirectUrl = new URL("/", request.url);
      return NextResponse.redirect(redirectUrl);
    }
  }

  const response = NextResponse.next();

  if (process.env.VERCEL_ENV !== "production") {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/|brand/|partners/).*)"],
};
