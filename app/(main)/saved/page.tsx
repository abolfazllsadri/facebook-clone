import type { Metadata } from "next";
import PageContainer from "@/components/layout/PageContainer";
import Posts from "@/components/posts/Posts";
import { requirePageUser } from "@/lib/session";

export const metadata: Metadata = { title: "Saved" };

export default async function Page() {
  await requirePageUser();

  return (
    <PageContainer>
      <header>
        <h1 className="text-2xl font-bold text-gray-900">Saved</h1>
        <p className="text-sm text-gray-500">Posts you saved for later.</p>
      </header>

      <Posts
        savedOnly
        emptyText="Tap the bookmark on a post to save it here."
      />
    </PageContainer>
  );
}
