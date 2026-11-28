import "server-only";
import { auth } from "@/auth";
import { cache } from "react";
import { redirect } from "next/navigation";
import { UnauthorizedError } from "@/lib/errors";

/** Memoizes session lookup during React Server Component rendering */
export const getSession = cache(async () => auth());

/** For data-service functions: throws when nobody is signed in */
export async function requireUser() {
  const session = await getSession();

  if (!session?.user) throw new UnauthorizedError();

  return session.user;
}

/** For pages and layouts: sends signed-out visitors to the login page */
export async function requirePageUser() {
  const session = await getSession();

  if (!session?.user) redirect("/login");

  return session.user;
}
