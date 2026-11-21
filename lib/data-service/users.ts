import "server-only";
import { cache } from "react";
import { type Models, Query } from "node-appwrite";
import { tablesDB } from "@/lib/appwrite/client";
import { DATABASE_ID, USERS_TABLE_ID } from "@/lib/appwrite/config";
import { requireUser } from "@/lib/session";
import type { Author } from "@/lib/types";

function toAuthor(row: Models.DefaultRow): Author {
  return { id: row.$id, name: row.name || null, image: row.image || null };
}

/** Helper for other data-service files (no auth check of its own).
many authors in one query, returned as a Map by id */
export async function getAuthors(userIds: string[]) {
  const ids = [...new Set(userIds)];
  const authors = new Map<string, Author>();

  if (ids.length === 0) return authors;

  const { rows } = await tablesDB.listRows({
    databaseId: DATABASE_ID,
    tableId: USERS_TABLE_ID,
    queries: [Query.equal("$id", ids), Query.limit(ids.length)],
  });

  for (const row of rows) authors.set(row.$id, toAuthor(row));

  return authors;
}

/** One author. cached, so a page and its generateMetadata share one request */
export const getAuthor = cache(async (id: string) => {
  await requireUser();

  if (!id || id.length > 36) return null;

  const authors = await getAuthors([id]);

  return authors.get(id) ?? null;
});

/** Newest users first (People page and right sidebar) */
export async function getRecentUsers({
  limit,
  excludeId,
}: {
  limit: number;
  excludeId?: string;
}) {
  await requireUser();

  const { rows } = await tablesDB.listRows({
    databaseId: DATABASE_ID,
    tableId: USERS_TABLE_ID,
    queries: [Query.orderDesc("$createdAt"), Query.limit(limit + 1)],
  });

  return rows
    .filter((row) => row.$id !== excludeId)
    .slice(0, limit)
    .map(toAuthor);
}
