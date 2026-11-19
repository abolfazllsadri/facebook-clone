import Link from "next/link";
import { auth } from "@/auth";
import { getRecentUsers } from "@/lib/data-service/users";
import PersonLink from "@/components/people/PersonLink";

export default async function PeopleSidebar() {
  const session = await auth();

  const users = await getRecentUsers({
    limit: 8,
    excludeId: session?.user?.id,
  }).catch(() => []);

  return (
    <aside className="scroll sticky top-14 hidden max-h-[calc(100dvh-56px)] w-72 shrink-0 self-start overflow-y-auto py-4 pr-4 lg:block xl:w-80">
      <div className="mb-1 flex items-center justify-between px-2">
        <h4 className="text-lg font-semibold text-gray-600">People</h4>

        <Link
          href="/people"
          className="text-sm font-medium text-blue-500 hover:underline"
        >
          See all
        </Link>
      </div>

      {users.length === 0 ? (
        <p className="px-2 py-3 text-sm text-gray-500">
          Nobody else has joined yet.
        </p>
      ) : (
        <ul className="flex flex-col">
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
