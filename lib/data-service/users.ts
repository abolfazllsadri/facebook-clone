import { Query } from "node-appwrite";
import { tablesDB } from "@/lib/appwrite/server";
import type { Author } from "@/lib/types";

const databaseId = process.env.APPWRITE_DATABASE_ID!;
const tableId = process.env.APPWRITE_USERS_TABLE_ID!;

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

  for (const row of rows) {
    authors.set(row.$id, {
      id: row.$id,
      name: row.name || null,
      image: row.image || null,
    });
  }

  return authors;
}
