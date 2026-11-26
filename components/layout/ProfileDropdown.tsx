"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { logout } from "@/actions/auth";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import {
  ArrowRightStartOnRectangleIcon as LogoutIcon,
  MoonIcon,
  SunIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import { profileHref } from "@/lib/utils";
import Avatar from "@/components/ui/Avatar";
import Tooltip from "@/components/ui/Tooltip";
import type { User } from "@/lib/types";
import LogoutDialog from "@/components/auth/LogoutDialog";

export default function ProfileDropdown({ user }: { user: User }) {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);

  const fullName = user?.name ?? "";
  const email = user?.email ?? "";

  return (
    <>
      <Menu as="div" className="relative inline-block text-left">
        {({ open }) => (
          <>
            <Tooltip content="Account">
              <MenuButton className="cursor-pointer rounded-full focus:outline-none">
                <Avatar user={user} isOpen={open} showChevron />
              </MenuButton>
            </Tooltip>

            <MenuItems
              transition
              anchor="bottom end"
              className="bg-surface z-300 mt-2 w-48 origin-top-right rounded-lg shadow-lg ring-1 ring-black/5 transition duration-100 ease-out focus:outline-none data-closed:scale-95 data-closed:opacity-0 sm:w-56"
            >
              <div className="border-b border-gray-100 px-4 py-3">
                <p className="truncate text-sm font-medium text-gray-900">
                  {fullName}
                </p>

                <p className="truncate text-xs text-gray-500">{email}</p>
              </div>

              <div className="py-1">
                {!pathname.startsWith("/profile") && (
                  <MenuItem>
                    {({ focus }) => (
                      <Link
                        href={profileHref(user?.id)}
                        className={`flex w-full items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 transition-colors data-focus:bg-gray-100 ${focus ? "bg-gray-100" : ""}`}
                      >
                        <UserIcon className="h-5 w-5" />
                        <span>View profile</span>
                      </Link>
                    )}
                  </MenuItem>
                )}

                <MenuItem>
                  {({ focus }) => (
                    <button
                      onClick={() =>
                        setTheme(resolvedTheme === "dark" ? "light" : "dark")
                      }
                      className={`flex w-full cursor-pointer items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 transition-colors data-focus:bg-gray-100 ${focus ? "bg-gray-100" : ""}`}
                    >
                      <SunIcon className="hidden h-5 w-5 dark:block" />
                      <MoonIcon className="h-5 w-5 dark:hidden" />

                      <span className="dark:hidden">Dark mode</span>
                      <span className="hidden dark:inline">Light mode</span>
                    </button>
                  )}
                </MenuItem>

                <MenuItem>
                  {({ focus }) => (
                    <button
                      type="button"
                      onClick={() => setIsLogoutOpen(true)}
                      className={`flex w-full cursor-pointer items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 transition-colors data-focus:bg-red-50 ${focus ? "bg-red-50" : ""}`}
                    >
                      <LogoutIcon className="size-5" />
                      <span>Log out</span>
                    </button>
                  )}
                </MenuItem>
              </div>
            </MenuItems>
          </>
        )}
      </Menu>

      <LogoutDialog
        action={logout}
        open={isLogoutOpen}
        onClose={() => setIsLogoutOpen(false)}
      />
    </>
  );
}
