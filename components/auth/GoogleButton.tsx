"use client";

import GoogleLogo from "@/components/auth/GoogleLogo";
import Spinner from "@/components/ui/Spinner";
import { useFormStatus } from "react-dom";

export default function GoogleButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="bg-surface flex min-h-11 min-w-56 cursor-pointer items-center justify-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-900 shadow-2xs transition-[background-color,transform,opacity] duration-150 ease-out not-disabled:hover:bg-gray-50 not-disabled:active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? (
        <span className="flex items-center gap-2">
          <Spinner />
          <span className="text-gray-700">Signing in...</span>
        </span>
      ) : (
        <>
          <GoogleLogo />
          <span>Continue with Google</span>
        </>
      )}
    </button>
  );
}
