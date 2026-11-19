import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { profileHref } from "@/lib/utils";

export const metadata = { title: "Profile" };

export default async function Page() {
  const session = await auth();
  const user = session?.user;

  if (!user?.id) redirect("/login");

  redirect(profileHref(session.user.id));
}
