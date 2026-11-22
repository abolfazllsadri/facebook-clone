import { getSession } from "@/lib/session";
import { getPosts } from "@/lib/data-service/posts";
import PostCard from "@/components/posts/PostCard";
import ScrollToPost from "@/components/posts/ScrollToPost";
import PostsError from "@/components/posts/PostsError";

type PostsProps = {
  userId?: string;
  savedOnly?: boolean; // only posts the current user saved
  emptyText?: string;
};

export default async function Posts({
  userId,
  savedOnly,
  emptyText = "Be the first to share something.",
}: PostsProps) {
  const session = await getSession();

  const posts = await getPosts({ userId, savedOnly }).catch((error) => {
    console.error("Failed to load posts:", error);
    return null;
  });

  if (!posts) return <PostsError />;

  if (posts.length === 0)
    return (
      <div className="shadow-box bg-surface motion-safe:animate-fade-up rounded-xl p-8 text-center">
        <p className="text-lg font-semibold text-gray-900">No posts yet</p>
        <p className="mt-1 text-sm text-gray-500">{emptyText}</p>
      </div>
    );

  return (
    <>
      <ScrollToPost />

      <div className="w-full max-w-full space-y-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} currentUser={session?.user} />
        ))}
      </div>
    </>
  );
}
