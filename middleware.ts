import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { adminCookieName } from "@/lib/admin-session";
import { verifySessionTokenEdge } from "@/lib/admin-session-edge";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith("/admin") || pathname.startsWith("/admin/login")) {
    return NextResponse.next();
  }

  const session = await verifySessionTokenEdge(
    request.cookies.get(adminCookieName)?.value,
  );

  if (!session) {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
