"use client";

import { usePathname } from "next/navigation";
import ProfileNavItem from "@/components/layout/ProfileNavItem";
import SidebarItem from "@/components/layout/SidebarItem";
import { navItems } from "@/lib/nav-items";
import type { User } from "@/lib/types";

export default function SidebarNav({ user }: { user: User }) {
  const pathname = usePathname();

  return (
    <nav className="px-2">
      <ul className="flex flex-col gap-1">
        <ProfileNavItem user={user} />

        {navItems.map((item) => (
          <SidebarItem
            key={item.href}
            isActive={pathname === item.href}
            {...item}
          />
        ))}
      </ul>
    </nav>
  );
}
