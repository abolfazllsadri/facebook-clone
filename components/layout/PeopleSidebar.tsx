import Link from "next/link";
import { getSession } from "@/lib/session";
import { getRecentUsers } from "@/lib/data-service/users";
import PersonLink from "@/components/people/PersonLink";

export default async function PeopleSidebar() {
  const session = await getSession();

  const users = await getRecentUsers({
    limit: 8,
    excludeId: session?.user?.id,
  }).catch(() => []);

  return (
    <aside className="scroll hidden w-72 shrink-0 overflow-y-auto py-4 pr-4 xl:block">
      <div className="mb-1 flex items-center justify-between px-2">
        <h4 className="text-lg font-semibold text-gray-600">People</h4>

        <Link
          href="/people"
          className="-mx-1 rounded-md px-1 text-sm font-medium text-blue-500 hover:underline"
        >
          See all
        </Link>
      </div>

      {users.length === 0 ? (
        <p className="px-2 py-3 text-sm text-gray-500">
          Nobody else has joined yet.
        </p>
      ) : (
        <ul className="flex flex-col px-2">
          {users.map((user) => (
            <li key={user.id}>
              <PersonLink user={user} />
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
