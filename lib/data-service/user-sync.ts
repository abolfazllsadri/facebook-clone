import "server-only";
import { tablesDB } from "@/lib/appwrite/client";
import { DATABASE_ID, USERS_TABLE_ID } from "@/lib/appwrite/config";
import { notFoundToNull } from "@/lib/appwrite/errors";

/** Called by the sign-in callback, when there is no session yet, so no auth check here */
export async function upsertUser(user: {
  id: string;
  name?: string | null;
  image?: string | null;
}) {
  const data = { name: user.name ?? "", image: user.image ?? "" };
  const base = { databaseId: DATABASE_ID, tableId: USERS_TABLE_ID };

  const updated = await tablesDB
    .updateRow({ ...base, rowId: user.id, data })
    .catch(notFoundToNull);

  if (!updated) await tablesDB.createRow({ ...base, rowId: user.id, data });
}
