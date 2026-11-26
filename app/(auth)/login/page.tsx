import type { Metadata } from "next";
import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import Logo from "@/components/ui/Logo";
import LoginForm from "@/components/auth/LoginForm";
import ThemeToggle from "@/components/ui/ThemeToggle";

export const metadata: Metadata = {
  title: "Log in",
  description: "Sign in with Google to share posts, photos and comments.",
};

type PageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function Page({ searchParams }: PageProps) {
  const session = await getSession();
  if (session) redirect("/");

  const { error } = await searchParams;

  return (
    <main className="flex min-h-dvh items-center justify-center bg-gray-100 py-8 sm:px-4">
      <ThemeToggle className="fixed top-4 right-4" />

      <div className="bg-surface w-full max-w-sm rounded-2xl border border-gray-200/80 p-6 shadow-lg sm:max-w-md sm:p-8">
        <div className="mb-6 flex justify-center">
          <Logo width={80} height={80} />
        </div>

        <h1 className="mb-2 text-center text-3xl font-bold tracking-tight text-gray-900">
          Facebook
        </h1>

        <p className="mb-8 text-center text-sm text-gray-500">
          Sign in to continue
        </p>

        {error && (
          <p
            role="alert"
            className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-center text-sm text-red-700"
          >
            Authentication failed. Please try again.
          </p>
        )}

        <LoginForm />
      </div>
    </main>
  );
}
