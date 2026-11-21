import Link from "next/link";
import { requirePageUser } from "@/lib/session";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import { getRecentUsers } from "@/lib/data-service/users";
import ErrorState from "@/components/ui/ErrorState";
import PersonLink from "@/components/people/PersonLink";
import PageContainer from "@/components/layout/PageContainer";

export const metadata = { title: "People" };

export default async function Page() {
  const user = await requirePageUser();

  const users = await getRecentUsers({ limit: 60, excludeId: user.id }).catch(
    () => null,
  );

  if (!users)
    return (
      <ErrorState
        title="Couldn't load people"
        description="Please try again in a moment."
        icon={<ExclamationTriangleIcon className="h-12 w-12 text-amber-500" />}
      >
        <Link href="/people" className="btn-primary">
          Try again
        </Link>
      </ErrorState>
    );

  return (
    <PageContainer>
      <h1 className="px-1 text-2xl font-bold text-gray-900">People</h1>

      {users.length === 0 ? (
        <div className="shadow-box bg-surface rounded-xl p-8 text-center">
          <p className="text-lg font-semibold text-gray-900">
            Nobody else has joined yet
          </p>

          <p className="mt-1 text-sm text-gray-500">
            People who sign in will show up here.
          </p>
        </div>
      ) : (
        <ul className="grid gap-2 sm:grid-cols-2">
          {users.map((user) => (
            <li key={user.id} className="shadow-box bg-surface rounded-xl p-1">
              <PersonLink user={user} />
            </li>
          ))}
        </ul>
      )}
    </PageContainer>
  );
}
