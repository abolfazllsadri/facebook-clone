"use client";

import CreatePostForm from "@/components/create-post/CreatePostForm";
import type { User } from "@/lib/types";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { XMarkIcon as CloseIcon } from "@heroicons/react/24/outline";
import type { Dispatch, SetStateAction } from "react";

type ModalProps = {
  user: User;
  isOpen: boolean;
  handleToggle: Dispatch<SetStateAction<boolean>>;
};

function CreatePostModal({ isOpen, handleToggle, user }: ModalProps) {
  const onClose = () => handleToggle(false);

  return (
    <Dialog open={isOpen} onClose={handleToggle} className="relative z-300">
      <DialogBackdrop
        transition
        className="bg-surface/70 fixed inset-0 backdrop-blur-sm transition duration-200 ease-out data-closed:opacity-0"
      />

      <div className="fixed inset-0 flex items-center justify-center overflow-hidden sm:p-4">
        <DialogPanel
          transition
          className="bg-surface relative flex h-full max-h-full w-full min-w-0 flex-col overflow-hidden shadow-xl transition duration-200 ease-out data-closed:translate-y-6 data-closed:opacity-0 sm:h-auto sm:max-h-[90vh] sm:max-w-125 sm:rounded-lg sm:p-0 sm:data-closed:translate-y-0 sm:data-closed:scale-95"
        >
          <header className="relative border-b border-b-gray-300 px-4 py-4.5">
            <DialogTitle className="text-center text-xl font-bold">
              Create post
            </DialogTitle>

            <button
              className="absolute top-2 right-2 flex cursor-pointer items-center justify-center rounded-full bg-gray-200 p-1.5 transition hover:bg-gray-300"
              onClick={onClose}
            >
              <CloseIcon className="h-5.5 w-5.5 stroke-2 text-gray-700" />
            </button>
          </header>

          <CreatePostForm user={user} onClose={onClose} />
        </DialogPanel>
      </div>
    </Dialog>
  );
}

export default CreatePostModal;
