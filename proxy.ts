import { NextResponse } from "next/server";
import { auth } from "@/auth";

export const proxy = auth((request) => {
  const isLoginPage = request.nextUrl.pathname === "/login";
  const isSignedIn = Boolean(request.auth);

  if (!isSignedIn && !isLoginPage)
    return NextResponse.redirect(new URL("/login", request.nextUrl));

  if (isSignedIn && isLoginPage)
    return NextResponse.redirect(new URL("/", request.nextUrl));
});

export const config = {
  // Skip API routes (they check the session themselves), static files and
  // metadata files, so crawlers can still read the Open Graph image
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:jpg|jpeg|png|svg|ico|webp)$).*)",
  ],
};
