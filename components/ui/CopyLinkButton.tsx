"use client";

import { toast } from "sonner";
import { LinkIcon } from "@heroicons/react/24/outline";

type CopyLinkButtonProps = {
  path: string; // e.g. "/profile/123"
  label?: string;
  className?: string;
};

export default function CopyLinkButton({
  path,
  label = "Copy link",
  className = "",
}: CopyLinkButtonProps) {
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${path}`);

      toast.success("Link copied");
    } catch {
      toast.error("Couldn't copy the link.");
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      data-ring-inset
      className={`btn-secondary gap-2 ${className}`}
    >
      <LinkIcon className="size-5 shrink-0" />
      <span>{label}</span>
    </button>
  );
}
