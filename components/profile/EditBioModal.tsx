"use client";

import { useState, useTransition } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { toast } from "sonner";
import { updateBio } from "@/actions/profile";
import { MAX_BIO_LENGTH, normalizeBio, validateBio } from "@/lib/validation";
import { focusAtEnd } from "@/lib/utils";

type EditBioModalProps = {
  initialBio: string;
  onClose: () => void;
};

export default function EditBioModal({
  initialBio,
  onClose,
}: EditBioModalProps) {
  const [bio, setBio] = useState(initialBio);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const unchanged = normalizeBio(bio) === normalizeBio(initialBio);

  function handleSave() {
    const error = validateBio(normalizeBio(bio));

    if (error) return setError(error);

    startTransition(async () => {
      const result = await updateBio(bio).catch(() => null);

      if (!result?.success) {
        setError(result?.error ?? "Couldn't save your bio.");
        return;
      }

      toast.success("Bio updated");
      onClose();
    });
  }

  return (
    <Dialog
      open
      onClose={isPending ? () => {} : onClose}
      className="relative z-300"
    >
      <div aria-hidden className="fixed inset-0 bg-black/40" />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className="shadow-box bg-surface motion-safe:animate-fade-up w-full max-w-md rounded-xl p-4">
          <DialogTitle className="text-lg font-semibold text-gray-900">
            Edit bio
          </DialogTitle>

          <p className="mb-3 text-sm text-gray-500">
            A short line about you. Leave it empty to remove it.
          </p>

          <textarea
            value={bio}
            onChange={(event) => {
              setBio(event.target.value);
              setError(null);
            }}
            rows={3}
            dir="auto"
            ref={focusAtEnd}
            disabled={isPending}
            className="w-full resize-none rounded-lg border border-gray-200 bg-transparent p-3 text-gray-900"
          />

          <div className="mt-1 flex items-center justify-between text-xs">
            <p role="alert" className="text-red-600">
              {error}
            </p>

            <span
              className={
                normalizeBio(bio).length > MAX_BIO_LENGTH
                  ? "text-red-600"
                  : "text-gray-500"
              }
            >
              {normalizeBio(bio).length}/{MAX_BIO_LENGTH}
            </span>
          </div>

          <div className="mt-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isPending}
              className="btn-secondary"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={isPending || unchanged}
              className="btn-primary"
            >
              {isPending ? "Saving..." : "Save"}
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
