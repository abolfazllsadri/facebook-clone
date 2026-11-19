import Link from "next/link";
import ErrorState from "@/components/ui/ErrorState";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <ErrorState
      fullPage
      code="404"
      title="This page isn't available"
      description="The link may be broken, or the page may have been removed."
    >
      <Link href="/" className="btn-primary">
        Back to home
      </Link>
    </ErrorState>
  );
}
