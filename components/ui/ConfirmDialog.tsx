"use client";

import {
  Description,
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";

type ConfirmDialogProps = {
  open: boolean;
  title: string;
  description: React.ReactNode;
  confirmLabel: string;
  icon?: React.ReactNode;
  destructive?: boolean;
  pending?: boolean;
  onConfirm: () => void;
  onClose: () => void;
};

export default function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  icon,
  destructive,
  pending,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={pending ? () => {} : onClose}
      className="relative z-300"
    >
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/40 transition duration-200 data-closed:opacity-0"
      />

      {/* Bottom sheet on phones, centered card from sm up */}
      <div className="fixed inset-0 flex items-end justify-center p-4 sm:items-center">
        <DialogPanel
          transition
          className="shadow-box bg-surface w-full max-w-sm rounded-2xl p-5 text-center transition duration-200 data-closed:translate-y-4 data-closed:opacity-0 sm:data-closed:translate-y-0 sm:data-closed:scale-95"
        >
          {icon && (
            <div
              className={`mx-auto mb-3 flex size-12 items-center justify-center rounded-full ${
                destructive
                  ? "bg-red-100 text-red-700"
                  : "bg-blue-100 text-blue-700"
              }`}
            >
              {icon}
            </div>
          )}

          <DialogTitle className="text-lg font-semibold text-gray-900">
            {title}
          </DialogTitle>

          <Description className="mt-1 text-sm text-gray-500">
            {description}
          </Description>

          <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={onClose}
              disabled={pending}
              className="btn-secondary cursor-pointer disabled:cursor-not-allowed disabled:opacity-80 sm:min-w-28"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={onConfirm}
              disabled={pending}
              className={`${
                destructive
                  ? "rounded-lg bg-red-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                  : "btn-primary"
              } cursor-pointer sm:min-w-28`}
            >
              {pending ? "Please wait..." : confirmLabel}
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
