"use client";

import { useTheme } from "next-themes";
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { useIsMounted } from "@/components/ui/useIsMounted";

type ThemeToggleProps = { className?: string };

export default function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();

  // false on the server and during hydration, true afterwards
  const isMounted = useIsMounted();

  const isDark = isMounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`shadow-box bg-surface cursor-pointer rounded-full p-2.5 text-gray-500 transition-colors hover:text-gray-900 ${className}`}
    >
      {isDark ? (
        <SunIcon className="size-5" />
      ) : (
        <MoonIcon className="size-5" />
      )}
    </button>
  );
}
