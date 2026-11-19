"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import ErrorState from "@/components/ui/ErrorState";

type ErrorProps = {
  reset: () => void;
  error: Error & { digest?: string };
};

export default function Error({ reset, error }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorState
      title="Something went wrong"
      description="An unexpected error happened. Please try again."
      icon={<ExclamationTriangleIcon className="h-12 w-12 text-amber-500" />}
    >
      <button type="button" className="btn-primary" onClick={() => reset()}>
        Try again
      </button>

      <Link href="/" className="btn-secondary">
        Back to home
      </Link>
    </ErrorState>
  );
}
