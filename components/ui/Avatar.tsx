import Image from "next/image";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import defaultUser from "@/public/default-user.png";

type AvatarProps = {
  user?: { name?: string | null; image?: string | null } | null;
  size?: "sm" | "md" | "lg" | "xl";
  showChevron?: boolean;
  isOpen?: boolean;
};

const sizes = {
  sm: {
    avatarClass: "h-8 w-8",
    iconClass: "h-3 w-3",
    sizes: "36px",
  },
  md: {
    avatarClass: "h-10 w-10",
    iconClass: "h-4 w-4",
    sizes: "40px",
  },
  lg: {
    avatarClass: "h-14 w-14",
    iconClass: "h-5 w-5",
    sizes: "56px",
  },
  xl: {
    avatarClass: "h-28 w-28",
    iconClass: "h-6 w-6",
    sizes: "112px",
  },
} as const;

function Avatar({ user, showChevron, size = "md", isOpen }: AvatarProps) {
  const profile = user?.image ?? defaultUser;
  const config = sizes[size];

  const avatarClasses = `relative ${config.avatarClass} cursor-pointer rounded-full transition active:scale-[0.96]`;
  const iconClasses = `absolute -right-0.5 -bottom-0.5 z-50 ${config.iconClass} rounded-full border-3 border-surface bg-gray-200 stroke-3 transition-transform ${
    isOpen ? "rotate-180" : ""
  }`;

  return (
    <div className={avatarClasses}>
      <Image
        fill
        preload
        src={profile}
        sizes={config.sizes}
        alt={`User ${user?.name ?? "logo"}`}
        className="rounded-full object-cover transition hover:brightness-95"
      />

      {showChevron && <ChevronDownIcon className={iconClasses} />}
    </div>
  );
}

export default Avatar;
