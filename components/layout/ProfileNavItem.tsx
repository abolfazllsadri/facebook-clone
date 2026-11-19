import Link from "next/link";
import Avatar from "@/components/ui/Avatar";
import { profileHref } from "@/lib/utils";
import type { User } from "@/lib/types";

export default function ProfileNavItem({ user }: { user: User }) {
  return (
    <li>
      <Link
        href={profileHref(user?.id)}
        className="flex w-full items-center gap-3 rounded-lg px-2 py-3 text-base font-medium text-gray-600 transition hover:bg-blue-50 hover:text-blue-500"
      >
        <Avatar user={user} size="sm" />
        <span className="truncate">{user?.name}</span>
      </Link>
    </li>
  );
}
