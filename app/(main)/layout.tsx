import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import LeftSidebar from "@/components/layout/LeftSidebar";
import Header from "@/components/layout/Header";
import PeopleSidebar from "@/components/layout/PeopleSidebar";
import MobileNav from "@/components/layout/MobileNav";

export const metadata: Metadata = {
  title: {
    template: "%s | Facebook Clone",
    default: "Facebook Clone",
  },
  description: "This is a simple facebook clone website.",
};

export default async function MainLayout({ children }: LayoutProps<"/">) {
  const session = await auth();

  if (!session) redirect("/login");

  return (
    <div className="min-h-dvh bg-gray-100">
      <Header />

      <div className="mx-auto flex w-full max-w-384 gap-3 pt-14 lg:gap-4">
        <LeftSidebar />
        <main className="min-w-0 flex-1">{children}</main>
        <PeopleSidebar />
      </div>

      {/* Mobile-only bottom navigation */}
      <MobileNav user={session.user} />
    </div>
  );
}
