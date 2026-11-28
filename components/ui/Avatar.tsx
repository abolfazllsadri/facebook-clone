import Image from "next/image";
import defaultUser from "@/public/default-user.png";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { sizedAvatar } from "@/lib/utils";

type AvatarProps = {
  user?: { name?: string | null; image?: string | null } | null;
  size?: "sm" | "md" | "lg" | "xl";
  showChevron?: boolean;
  isOpen?: boolean;
  shine?: boolean; // glass sweep on hover
};

const sizes = {
  sm: { avatarClass: "h-8 w-8", iconClass: "h-3 w-3", sizes: "36px" },
  md: { avatarClass: "h-10 w-10", iconClass: "h-4 w-4", sizes: "40px" },
  lg: { avatarClass: "h-14 w-14", iconClass: "h-5 w-5", sizes: "56px" },
  xl: { avatarClass: "h-28 w-28", iconClass: "h-6 w-6", sizes: "112px" },
} as const;

const SOURCE_SIZE = { sm: 96, md: 96, lg: 192, xl: 320 } as const;

export default function Avatar({
  user,
  size = "md",
  showChevron,
  isOpen,
  shine = true,
}: AvatarProps) {
  const config = sizes[size];

  return (
    <div
      className={`group/avatar relative shrink-0 ${config.avatarClass} rounded-full transition active:scale-[0.96]`}
    >
      {/* Inner layer clips the image and the shine; the chevron stays outside it */}
      <div className="absolute inset-0 overflow-hidden rounded-full">
        <Image
          fill
          src={sizedAvatar(user?.image ?? "", SOURCE_SIZE[size]) || defaultUser}
          sizes={config.sizes}
          alt={`User ${user?.name ?? "logo"}`}
          className="object-cover transition duration-500 motion-safe:group-hover/avatar:scale-110"
        />

        {shine && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/60 to-transparent opacity-0 motion-safe:group-hover/avatar:translate-x-[320%] motion-safe:group-hover/avatar:opacity-100 motion-safe:group-hover/avatar:transition motion-safe:group-hover/avatar:duration-700"
          />
        )}
      </div>

      {showChevron && (
        <ChevronDownIcon
          className={`absolute -right-0.5 -bottom-0.5 z-10 ${config.iconClass} border-surface rounded-full border-3 bg-gray-200 stroke-3 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      )}
    </div>
  );
}
