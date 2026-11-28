"use client";

import { useState } from "react";
import { PencilSquareIcon } from "@heroicons/react/24/outline";
import EditBioModal from "@/components/profile/EditBioModal";

export default function EditBioButton({ initialBio }: { initialBio: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="btn-secondary inline-flex items-center gap-2"
      >
        <PencilSquareIcon className="size-5" />
        {initialBio ? "Edit bio" : "Add bio"}
      </button>

      {isOpen && (
        <EditBioModal
          initialBio={initialBio}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
