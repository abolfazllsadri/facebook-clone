"use client";

import Link from "next/link";
import { useState } from "react";
import { profileHref } from "@/lib/utils";
import { PhotoIcon } from "@heroicons/react/24/solid";
import Avatar from "@/components/ui/Avatar";
import CreatePostModal from "@/components/create-post/CreatePostModal";
import type { User } from "@/lib/types";

export default function CreatePostBar({ user }: { user: User }) {
  const [isOpen, setIsOpen] = useState(false);
  const firstName = user?.name?.split(" ")[0];

  return (
    <>
      <div className="shadow-box bg-surface flex items-center gap-2 rounded-xl px-3 py-3 sm:px-4">
        <Link className="rounded-full" href={profileHref(user?.id)}>
          <Avatar user={user} />
        </Link>

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="min-h-10 grow cursor-pointer truncate rounded-full bg-gray-200/60 px-3 py-2 pt-2.5 text-left text-[15px] text-gray-500 transition select-none hover:bg-gray-200 focus:outline-none sm:text-base"
        >
          What&apos;s on your mind, {firstName}?
        </button>

        <button
          type="button"
          aria-label="Add a photo"
          onClick={() => setIsOpen(true)}
          className="flex min-h-10 min-w-10 cursor-pointer items-center justify-center rounded-lg hover:bg-gray-200"
        >
          <PhotoIcon className="h-6.5 w-6.5 text-green-500" />
        </button>
      </div>

      <CreatePostModal
        user={user}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
