import Link from "next/link";
import { profileHref } from "@/lib/utils";
import UserInfo from "@/components/ui/UserInfo";
import type { User } from "@/lib/types";

export default function ProfileNavItem({ user }: { user: User }) {
  return (
    <li>
      <Link
        data-ring-inset
        href={profileHref(user?.id)}
        className="flex w-full items-center gap-3 rounded-xl px-2 py-3 text-base font-medium text-gray-600 transition hover:bg-blue-50 hover:text-blue-500"
      >
        <UserInfo user={user} size="sm" />
      </Link>
    </li>
  );
}
