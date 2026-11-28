import "server-only";

function required(name: string) {
  const value = process.env[name];

  if (!value) throw new Error(`Missing environment variable: ${name}`);

  return value;
}

export const APPWRITE_ENDPOINT = required("NEXT_PUBLIC_APPWRITE_ENDPOINT");
export const APPWRITE_PROJECT_ID = required("NEXT_PUBLIC_APPWRITE_PROJECT_ID");
export const APPWRITE_API_KEY = required("APPWRITE_API_KEY");

export const DATABASE_ID = required("APPWRITE_DATABASE_ID");
export const IMAGES_BUCKET_ID = required("APPWRITE_POST_IMAGES_BUCKET_ID");
export const POSTS_TABLE_ID = required("APPWRITE_POSTS_TABLE_ID");
export const USERS_TABLE_ID = required("APPWRITE_USERS_TABLE_ID");
export const LIKES_TABLE_ID = required("APPWRITE_LIKES_TABLE_ID");
export const COMMENTS_TABLE_ID = required("APPWRITE_COMMENTS_TABLE_ID");
export const SAVES_TABLE_ID = required("APPWRITE_SAVES_TABLE_ID");
