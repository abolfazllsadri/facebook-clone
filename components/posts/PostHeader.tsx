import UserInfo from "@/components/ui/UserInfo";
import RelativeTime from "@/components/ui/RelativeTime";
import type { Author } from "@/lib/types";

type PostHeaderProps = {
  user: Author | null;
  createdAt: string;
};

export default function PostHeader({ user, createdAt }: PostHeaderProps) {
  return (
    <div className="p-3 pr-12">
      <UserInfo
        linked
        user={user}
        subtitle={<RelativeTime date={createdAt} />}
      />
    </div>
  );
}
