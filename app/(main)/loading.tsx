import PostSkeleton from "@/components/posts/PostSkeleton";

export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-4 px-4 pt-6 pb-24 md:pb-6 lg:px-8">
      {Array.from({ length: 15 }, (_, i) => i + 1).map((item) => (
        <PostSkeleton key={item} />
      ))}
    </div>
  );
}
