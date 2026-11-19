import { auth } from "@/auth";
import { logout } from "@/lib/actions/auth";
import { cache } from "react";
import { notFound } from "next/navigation";
import { getAuthors } from "@/lib/data-service/users";
import Avatar from "@/components/ui/Avatar";
import Posts from "@/components/posts/Posts";
import type { Metadata } from "next";

const getAuthor = cache(async (id: string) => {
  const authors = await getAuthors([id]);
  return authors.get(id) ?? null;
});

export async function generateMetadata({
  params,
}: PageProps<"/profile/[id]">): Promise<Metadata> {
  const { id } = await params;
  const author = id.length <= 36 ? await getAuthor(id) : null;

  return { title: author?.name ?? "Profile" };
}

export default async function Page({ params }: PageProps<"/profile/[id]">) {
  const { id } = await params;

  const [session, author] = await Promise.all([auth(), getAuthor(id)]);

  if (!author) notFound();

  const isOwnProfile = session?.user?.id === id;
  const name = author.name || "Unknown user";

  return (
    <div className="mx-auto w-full max-w-3xl space-y-4 px-4 pt-6 pb-24 md:pb-6 lg:px-8">
      <section className="shadow-box bg-surface overflow-hidden rounded-xl">
        <div className="h-32 bg-linear-to-br from-blue-500 via-indigo-500 to-purple-500 sm:h-44" />

        <div className="flex flex-col items-center gap-3 px-4 pb-5 sm:flex-row sm:items-end sm:gap-5 sm:px-6">
          <div className="border-surface bg-surface -mt-14 shrink-0 rounded-full border-4">
            <Avatar user={author} size="xl" />
          </div>

          <h1 className="min-w-0 flex-1 truncate text-center text-2xl font-bold text-gray-900 sm:pb-2 sm:text-left">
            {name}
          </h1>

          {isOwnProfile && (
            <form action={logout}>
              <button type="submit" className="btn-secondary">
                Log out
              </button>
            </form>
          )}
        </div>
      </section>

      <h2 className="px-1 text-lg font-bold text-gray-900">Posts</h2>

      <Posts
        userId={id}
        emptyText={
          isOwnProfile
            ? "Posts you share will show up here."
            : `${name} hasn't posted yet.`
        }
      />
    </div>
  );
}
