import Image from "next/image";
import PostActions from "@/components/posts/PostActions";
import PostHeader from "@/components/posts/PostHeader";
import PostMenu from "@/components/posts/PostMenu";
import ImageLightbox from "@/components/posts/ImageLightbox";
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

      {imageId && (
        <ImageLightbox src={`/api/images/${imageId}`} alt="Post photo">
          <div className="relative flex aspect-4/3 max-h-125 w-full items-center justify-center overflow-hidden bg-gray-100">
            {/* Blurred background */}
            <div
              aria-hidden
              style={{ backgroundImage: `url(/api/images/${imageId})` }}
              className="absolute inset-0 scale-120 bg-cover bg-center opacity-60 blur-2xl"
            />

            {/* Main image */}
            <Image
              fill
              alt="Post image"
              src={`/api/images/${imageId}`}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 680px"
              className="z-10 object-contain"
            />
          </div>
        </ImageLightbox>
      )}

      <PostActions post={post} currentUser={currentUser} />
    </article>
  );
}
