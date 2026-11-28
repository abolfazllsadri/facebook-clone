"use client";

import { useState } from "react";
import { ArrowRightStartOnRectangleIcon as LogoutIcon } from "@heroicons/react/24/outline";
import LogoutDialog from "@/components/auth/LogoutDialog";

type LogoutButtonProps = {
  action: () => Promise<void>;
};

export default function LogoutButton({ action }: LogoutButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="btn-secondary inline-flex items-center gap-2 bg-red-100 whitespace-nowrap text-red-700 transition-colors hover:bg-red-200/70"
      >
        <LogoutIcon className="size-5 shrink-0" />
        <span>Log out</span>
      </button>

      <LogoutDialog
        open={isOpen}
        action={action}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
