import { NextRequest, NextResponse } from "next/server";
import { decrypt } from "@/lib/session-token";

// Optimistic check: lock admin pages, and skip Sign in if already logged in.
export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const session = await decrypt(request.cookies.get("yona_session")?.value);
  const signedIn = Boolean(session?.userId);
  const isAuthPage = path === "/admin" || path === "/admin/signup";
  const isAdminPage = path === "/admin" || path.startsWith("/admin/");

  if (isAdminPage && !isAuthPage && !signedIn) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  if (isAuthPage && signedIn) {
    return NextResponse.redirect(new URL("/admin/dashboard", request.url));
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", path);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
