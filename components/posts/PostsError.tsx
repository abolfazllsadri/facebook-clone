"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import ErrorState from "@/components/ui/ErrorState";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";

export default function PostsError() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <ErrorState
      title="Couldn't load posts"
      description="Check your connection and try again."
      icon={<ExclamationTriangleIcon className="h-12 w-12 text-amber-500" />}
    >
      <button
        type="button"
        disabled={isPending}
        className="btn-primary"
        onClick={() => startTransition(() => router.refresh())}
      >
        {isPending ? "Retrying..." : "Try again"}
      </button>
    </ErrorState>
  );
}
