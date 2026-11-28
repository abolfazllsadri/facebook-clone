import { requirePageUser } from "@/lib/session";
import { redirect } from "next/navigation";
import { profileHref } from "@/lib/utils";

export const metadata = { title: "Profile" };

export default async function Page() {
  const user = await requirePageUser();
  redirect(profileHref(user.id));
}
