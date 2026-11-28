import UserInfo from "@/components/ui/UserInfo";
import RelativeTime from "@/components/ui/RelativeTime";
import type { Author } from "@/lib/types";

type PostHeaderProps = {
  user: Author | null;
  createdAt: string;
  edited: boolean;
};

export default function PostHeader({
  user,
  createdAt,
  edited,
}: PostHeaderProps) {
  return (
    <div className="p-3 pr-12">
      <UserInfo
        linked
        user={user}
        subtitle={
          <div className="flex flex-nowrap items-center gap-1 whitespace-nowrap">
            <RelativeTime date={createdAt} />
            {edited && <span> · Edited</span>}
          </div>
        }
      />
    </div>
  );
}
