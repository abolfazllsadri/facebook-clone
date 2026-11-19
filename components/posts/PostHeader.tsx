import Link from "next/link";
import Avatar from "@/components/ui/Avatar";
import PostTime from "@/components/posts/PostTime";
import { profileHref } from "@/lib/utils";
import type { Author } from "@/lib/types";

type PostHeaderProps = {
  user: Author | null;
  createdAt: string;
};

export default function PostHeader({ user, createdAt }: PostHeaderProps) {
  const name = user?.name || "Unknown user";

  return (
    <div className="flex items-center gap-2 p-3 pr-12">
      {user ? (
        <Link href={profileHref(user.id)}>
          <Avatar user={user} />
        </Link>
      ) : (
        <Avatar user={user} />
      )}

      <div className="flex min-w-0 flex-col gap-0.5 leading-none">
        <h3 className="truncate text-[15px] font-semibold text-gray-900">
          {user ? (
            <Link href={profileHref(user.id)} className="hover:underline">
              {name}
            </Link>
          ) : (
            name
          )}
        </h3>

        <div className="text-xs font-medium text-gray-500">
          <PostTime createdAt={createdAt} />
        </div>
      </div>
    </div>
  );
}
