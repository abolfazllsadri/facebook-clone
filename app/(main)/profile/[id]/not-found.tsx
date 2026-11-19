import Link from "next/link";
import ErrorState from "@/components/ui/ErrorState";
import { UserIcon } from "@heroicons/react/24/outline";

export default function NotFound() {
  return (
    <ErrorState
      title="This profile isn't available"
      description="The user may not exist, or hasn't signed in yet."
      icon={<UserIcon className="h-12 w-12 text-blue-500" />}
    >
      <Link href="/" className="btn-primary">
        Back to home
      </Link>
    </ErrorState>
  );
}
