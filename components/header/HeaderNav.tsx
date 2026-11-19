"use client";

import { usePathname } from "next/navigation";
import { navItems } from "@/lib/data";
import HeaderItem from "@/components/header/HeaderItem";

export default function HeaderNav() {
  const pathname = usePathname();

  return (
    <nav className="hidden grow justify-center md:flex">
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
