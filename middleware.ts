import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect /studio routes unless STUDIO_DEMO=1
  if (pathname.startsWith("/studio")) {
    if (process.env.STUDIO_DEMO !== "1") {
      // Block access by redirecting to homepage with notice
      const redirectUrl = new URL("/", request.url);
      return NextResponse.redirect(redirectUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/studio", "/studio/:path*"],
};
