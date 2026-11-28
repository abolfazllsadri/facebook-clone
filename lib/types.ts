import type { Session } from "next-auth";

export type User = Session["user"];

// Shared result shape of every server action
export type ActionResult<T = object> =
  ({ success: true } & T) | { success: false; error: string };

export type Author = {
  id: string;
  name: string | null;
  image: string | null;
};

export type Profile = Author & { bio: string | null };

export type PostRecord = {
  id: string;
  userId: string;
  content: string;
  imageId: string | null;
  createdAt: string;
};

export type PostComment = {
  id: string;
  postId: string;
  userId: string;
  content: string;
  createdAt: string;
  author: Author | null;
};

export type Post = PostRecord & {
  author: Author | null;
  likeCount: number;
  likedByMe: boolean;
  commentCount: number;
  savedByMe: boolean;
  edited: boolean;
};

export type SearchPost = Omit<PostRecord, "userId"> & {
  user: Author | null;
};
