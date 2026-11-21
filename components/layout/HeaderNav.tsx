"use client";

import { usePathname } from "next/navigation";
import { navItems } from "@/lib/nav-items";
import HeaderItem from "@/components/layout/HeaderItem";

export default function HeaderNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Desktop navigation"
      className="hidden justify-center md:flex"
    >
      <ul className="flex list-none items-stretch space-x-6 md:space-x-2">
        {navItems.map(({ href, label, icons }) => (
          <HeaderItem
            key={href}
            href={href}
            title={label}
            icons={icons}
            isActive={pathname === href}
          />
        ))}
      </ul>
    </nav>
  );
}
