import Link from "next/link";
import Avatar from "@/components/ui/Avatar";
import { profileHref } from "@/lib/utils";
import type { User } from "@/lib/types";

export default function UserInfo({ user }: { user: User }) {
  return (
    <div className="flex items-start gap-3">
      <Link href={profileHref(user?.id)}>
        <Avatar user={user} />
      </Link>

      <h2 className="text-[15px] font-medium">{user?.name}</h2>
    </div>
  );
}
