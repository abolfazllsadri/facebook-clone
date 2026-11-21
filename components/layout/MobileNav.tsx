"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profileHref } from "@/lib/utils";
import { navItems } from "@/lib/nav-items";
import Avatar from "@/components/ui/Avatar";
import type { User } from "@/lib/types";

const linkClasses =
  "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5";

export default function MobileNav({ user }: { user: User }) {
  const pathname = usePathname();
  const isProfileActive = pathname.startsWith("/profile");

  return (
    <nav
      aria-label="Mobile navigation"
      className="bg-surface fixed inset-x-0 bottom-0 z-50 flex min-h-14 items-stretch justify-around border-t border-gray-300 pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_8px_rgba(0,0,0,0.1)] md:hidden"
    >
      {navItems.map(({ href, label, icons }) => {
        const isActive = pathname === href;
        const Icon = isActive ? icons.solid : icons.outline;

        return (
          <Link
            key={href}
            href={href}
            aria-label={label}
            data-ring-inset
            className={`${linkClasses} ${isActive ? "text-blue-500" : "text-gray-500"}`}
          >
            <Icon className="h-6 w-6" />
            <span className="text-[10px] leading-none font-medium">
              {label}
            </span>
          </Link>
        );
      })}

      <Link
        href={profileHref(user?.id)}
        aria-label="Profile"
        className={`${linkClasses} ${isProfileActive ? "text-blue-500" : "text-gray-500"}`}
      >
        <Avatar user={user} size="sm" />

        <span className="text-[10px] leading-none font-medium">Profile</span>
      </Link>
    </nav>
  );
}
