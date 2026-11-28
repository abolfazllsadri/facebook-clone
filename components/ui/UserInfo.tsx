import Link from "next/link";
import Avatar from "@/components/ui/Avatar";
import { profileHref } from "@/lib/utils";

type UserInfoProps = {
  user?: { id?: string; name?: string | null; image?: string | null } | null;
  subtitle?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  linked?: boolean;
  className?: string;
};

const nameClasses = {
  sm: "text-sm",
  md: "text-[15px]",
  lg: "text-lg",
} as const;

export default function UserInfo({
  user,
  subtitle,
  size = "md",
  linked = false,
  className = "",
}: UserInfoProps) {
  const name = user?.name || "Unknown user";
  const href = linked && user?.id ? profileHref(user.id) : null;
  const avatar = <Avatar user={user} size={size} />;

  return (
    <div className={`flex min-w-0 items-center gap-3 ${className}`}>
      {href ? (
        <Link href={href} className="shrink-0 rounded-full">
          {avatar}
        </Link>
      ) : (
        <span className="shrink-0">{avatar}</span>
      )}

      <div className="flex min-w-0 flex-col gap-0.5 leading-tight">
        <span
          dir="auto"
          className={`truncate font-semibold text-gray-900 ${nameClasses[size]}`}
        >
          {href ? (
            <Link href={href} className="hover:underline">
              {name}
            </Link>
          ) : (
            name
          )}
        </span>

        {subtitle && (
          <div className="text-xs font-medium text-gray-500">{subtitle}</div>
        )}
      </div>
    </div>
  );
}
