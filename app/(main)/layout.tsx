import { auth } from "@/auth";
import { redirect } from "next/navigation";
import LeftSidebar from "@/components/layout/LeftSidebar";
import Header from "@/components/layout/Header";
import PeopleSidebar from "@/components/layout/PeopleSidebar";
import MobileNav from "@/components/layout/MobileNav";
import MainScroll from "@/components/layout/MainScroll";
import type { Metadata } from "next";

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
    <div className="min-h-dvh bg-gray-100 md:flex md:h-dvh md:flex-col md:overflow-hidden">
      <Header />

      <div className="mx-auto flex w-full max-w-384 gap-3 pt-14 md:min-h-0 md:flex-1 lg:gap-4">
        <LeftSidebar />
        <MainScroll>{children}</MainScroll>
        <PeopleSidebar />
      </div>

      <MobileNav user={session.user} />
    </div>
  );
}
