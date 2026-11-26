"use client";

import { useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";

type ImageLightboxProps = {
  src: string;
  alt: string;
  className?: string;
  children: React.ReactNode; // the small image shown in the post
};

export default function ImageLightbox({
  src,
  alt,
  className,
  children,
}: ImageLightboxProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label="View photo"
        onClick={() => setIsOpen(true)}
        className={`cursor-zoom-in ${className}`}
      >
        {children}
      </button>

      <Dialog
        transition
        open={isOpen}
        onClose={() => setIsOpen(false)}
        className="relative z-300 transition duration-200 data-closed:opacity-0"
      >
        <div aria-hidden className="fixed inset-0 bg-black/90" />

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <DialogPanel className="relative flex max-h-full max-w-full items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              className="max-h-[90dvh] max-w-full rounded-lg object-contain"
            />
          </DialogPanel>

          <button
            type="button"
            aria-label="Close photo"
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 cursor-pointer rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
          >
            <XMarkIcon className="size-6" />
          </button>
        </div>
      </Dialog>
    </>
  );
}
