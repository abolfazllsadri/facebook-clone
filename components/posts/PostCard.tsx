import PostActions from "@/components/posts/PostActions";
import PostHeader from "@/components/posts/PostHeader";
import PostMenu from "@/components/posts/PostMenu";
import PostImage from "@/components/posts/PostImage";
import type { Post, User } from "@/lib/types";

type PostCardProps = {
  post: Post;
  currentUser?: User;
};

export default function PostCard({ post, currentUser }: PostCardProps) {
  const isOwner = post.userId === currentUser?.id;
  const { id, content, imageId, createdAt, author, edited } = post;

  return (
    <article
      id={`post-${id}`}
      className="shadow-box bg-surface motion-safe:animate-fade-up relative w-full max-w-full overflow-hidden rounded-xl"
    >
      {/* Only the owner sees the options menu */}
      {isOwner && (
        <div className="absolute top-2 right-2 z-50">
          <PostMenu content={content} hasImage={Boolean(imageId)} postId={id} />
        </div>
      )}

      <PostHeader edited={edited} user={author} createdAt={createdAt} />

      {content && (
        <div className="px-4 pb-4">
          <p
            dir="auto"
            className="text-base leading-5 wrap-break-word whitespace-pre-wrap text-gray-900"
          >
            {content}
          </p>
        </div>
      )}

      {imageId && <PostImage imageId={imageId} />}

      <PostActions post={post} currentUser={currentUser} />
    </article>
  );
}
