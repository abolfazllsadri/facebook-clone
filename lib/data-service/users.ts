import { cache } from "react";
import { Models, Query } from "node-appwrite";
import { tablesDB } from "@/lib/appwrite/server";
import type { Author } from "@/lib/types";
import { revalidatePath } from "next/cache";

const databaseId = process.env.APPWRITE_DATABASE_ID!;
const tableId = process.env.APPWRITE_USERS_TABLE_ID!;

function toAuthor(row: Models.DefaultRow): Author {
  return { id: row.$id, name: row.name || null, image: row.image || null };
}

// Create the user row, or update it if it already exists
export async function upsertUser(user: {
  id: string;
  name?: string | null;
  image?: string | null;
}) {
  const data = { name: user.name ?? "", image: user.image ?? "" };

  try {
    await tablesDB.updateRow({ databaseId, tableId, rowId: user.id, data });
  } catch {
    await tablesDB.createRow({ databaseId, tableId, rowId: user.id, data });
  }

  revalidatePath("/", "layout");
}

// Fetch many authors in one query and return them as a Map by id
export async function getAuthors(userIds: string[]) {
  const ids = [...new Set(userIds)];
  const authors = new Map<string, Author>();

  if (ids.length === 0) return authors;

  const { rows } = await tablesDB.listRows({
    databaseId,
    tableId,
    queries: [Query.equal("$id", ids), Query.limit(ids.length)],
  });

  for (const row of rows) authors.set(row.$id, toAuthor(row));

  return authors;
}

export const getAuthor = cache(async (id: string) => {
  // Appwrite row ids are at most 36 characters
  if (!id || id.length > 36) return null;

  const authors = await getAuthors([id]);
  return authors.get(id) ?? null;
});

// Newest users first (used by the People page and the right sidebar)
export async function getRecentUsers({
  limit,
  excludeId,
}: {
  limit: number;
  excludeId?: string;
}) {
  const { rows } = await tablesDB.listRows({
    databaseId,
    tableId,
    queries: [Query.orderDesc("$createdAt"), Query.limit(limit + 1)],
  });

  return rows
    .filter((row) => row.$id !== excludeId)
    .slice(0, limit)
    .map(toAuthor);
}
