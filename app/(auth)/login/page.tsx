import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import Logo from "@/components/ui/Logo";
import LoginForm from "@/components/auth/LoginForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log in",
  description: "Sign in with Google to share posts, photos and comments.",
};

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect("/");

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4 py-8">
      <div className="bg-surface w-full max-w-md rounded-xl p-6 shadow-lg sm:p-8">
        <div className="mb-8 flex justify-center">
          <Logo width={80} height={80} />
        </div>

        <h1 className="mb-2 text-center text-3xl font-bold">Facebook</h1>
        <p className="mb-8 text-center text-gray-500">Sign in to continue</p>

        <LoginForm />
      </div>
    </main>
  );
}
