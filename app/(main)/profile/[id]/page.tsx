import { cache, Suspense } from "react";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { getProfileStats } from "@/lib/data-service/posts";
import { getAuthors } from "@/lib/data-service/users";
import Posts from "@/components/posts/Posts";
import PostsSkeleton from "@/components/posts/PostsSkeleton";
import PageContainer from "@/components/layout/PageContainer";
import ProfileHeader from "@/components/profile/ProfileHeader";
import type { Metadata } from "next";

const getAuthor = cache(async (id: string) => {
  const authors = await getAuthors([id]);
  return authors.get(id) ?? null;
});

export async function generateMetadata({
  params,
}: PageProps<"/profile/[id]">): Promise<Metadata> {
  const { id } = await params;
  const author = await getAuthor(id);

  return { title: author?.name ?? "Profile" };
}

export default async function Page({ params }: PageProps<"/profile/[id]">) {
  const { id } = await params;

  const [session, author] = await Promise.all([auth(), getAuthor(id)]);

  if (!author) notFound();

  const stats = await getProfileStats(id).catch(() => null);

  const isOwnProfile = session?.user?.id === id;
  const name = author.name || "Unknown user";

  return (
    <PageContainer>
      <ProfileHeader
        stats={stats}
        author={author}
        isOwnProfile={isOwnProfile}
      />

      <h2 className="px-1 text-lg font-bold text-gray-900">Posts</h2>

      <Suspense fallback={<PostsSkeleton count={2} />}>
        <Posts
          userId={id}
          emptyText={
            isOwnProfile
              ? "Posts you share will show up here."
              : `${name} hasn't posted yet.`
          }
        />
      </Suspense>
    </PageContainer>
  );
}
