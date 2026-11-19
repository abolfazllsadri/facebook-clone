"use client";

import Link from "next/link";
import { useState } from "react";
import { profileHref } from "@/lib/utils";
import { PhotoIcon } from "@heroicons/react/24/solid";
import Avatar from "@/components/Avatar";
import CreatePostTrigger from "@/components/create-post/CreatePostTrigger";
import type { User } from "@/lib/types";

export default function CreatePost({ user }: { user: User }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="shadow-box bg-surface flex items-center gap-2 rounded-xl px-3 py-3 sm:px-4">
      <Link href={profileHref(user?.id)}>
        <Avatar user={user} />
      </Link>

      <CreatePostTrigger isOpen={isOpen} setIsOpen={setIsOpen} user={user} />

      <button
        type="button"
        aria-label="Add a photo"
        onClick={() => setIsOpen(true)}
        className="flex min-h-10 min-w-10 cursor-pointer items-center justify-center rounded-lg hover:bg-gray-200"
      >
        <PhotoIcon className="h-6.5 w-6.5 text-green-500" />
      </button>
    </div>
  );
}
