import { auth } from "@/auth";

export const proxy = auth;

export const config = {
  matcher: [
    "/((?!api/auth|_next/static|_next/image|favicon.ico|.*\\.png$).*)",
    "/profile",
    "/people",
    "/saved",
  ],
};
