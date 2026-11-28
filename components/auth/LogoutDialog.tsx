"use client";

import { useTransition } from "react";
import { ArrowRightStartOnRectangleIcon } from "@heroicons/react/24/outline";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

type LogoutDialogProps = {
  open: boolean;
  onClose: () => void;
  action: () => Promise<void>;
};

export default function LogoutDialog({
  open,
  onClose,
  action,
}: LogoutDialogProps) {
  const [isPending, startTransition] = useTransition();

  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      title="Log out?"
      description="You will need to sign in with Google again."
      confirmLabel="Log out"
      icon={<ArrowRightStartOnRectangleIcon className="size-6" />}
      pending={isPending}
      onConfirm={() => startTransition(() => action())}
    />
  );
}
