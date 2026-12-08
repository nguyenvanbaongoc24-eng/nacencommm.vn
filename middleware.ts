import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect /studio routes unless STUDIO_DEMO=1
  if (pathname.startsWith("/studio")) {
    if (process.env.STUDIO_DEMO !== "1") {
      const redirectUrl = new URL("/", request.url);
      return NextResponse.redirect(redirectUrl);
    }
  }

  const response = NextResponse.next();

  // Gắn X-Robots-Tag: noindex cho mọi bản không phải Production (Preview & Development)
  if (process.env.VERCEL_ENV !== "production") {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/|brand/|partners/).*)"],
};
