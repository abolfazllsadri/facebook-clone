"use client";

import { usePathname } from "next/navigation";
import ProfileNavItem from "@/components/header/ProfileNavItem";
import SidebarItem from "@/components/sidebar/SidebarItem";
import { navItems } from "@/lib/data";
import type { User } from "@/lib/types";

export default function SidebarNav({ user }: { user: User }) {
  const pathname = usePathname();

  return (
    <nav>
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
