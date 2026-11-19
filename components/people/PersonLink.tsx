import Link from "next/link";
import { profileHref } from "@/lib/utils";
import Avatar from "@/components/ui/Avatar";
import { Author } from "@/lib/types";

export default function PersonLink({ user }: { user: Author }) {
  return (
    <Link
      href={profileHref(user.id)}
      className="flex items-center gap-3 rounded-lg px-2 py-1.5 transition hover:bg-gray-200"
    >
      <span className="shrink-0">
        <Avatar user={user} />
      </span>

      <span className="min-w-0 truncate text-base font-medium text-gray-900">
        {user.name || "Unknown user"}
      </span>
    </Link>
  );
}
