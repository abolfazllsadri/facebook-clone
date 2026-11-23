import { logout } from "@/actions/auth";
import { profileHref } from "@/lib/utils";
import { ArrowRightStartOnRectangleIcon as LogoutIcon } from "@heroicons/react/24/outline";
import Avatar from "@/components/ui/Avatar";
import ProfileCover from "@/components/profile/ProfileCover";
import ProfileStats from "@/components/profile/ProfileStats";
import CopyLinkButton from "@/components/ui/CopyLinkButton";
import EditBioButton from "@/components/profile/EditBioButton";
import type { Author } from "@/lib/types";

type ProfileHeaderProps = {
  author: Author;
  isOwnProfile: boolean;
  stats: { postCount: number; lastPostAt: string | null } | null;
  bio: string | null;
};

export default function ProfileHeader({
  stats,
  author,
  isOwnProfile,
  bio,
}: ProfileHeaderProps) {
  const name = author.name || "Unknown user";

  return (
    // @container: the layout follows the card's width, not the screen's
    <section className="shadow-box bg-surface motion-safe:animate-fade-up @container rounded-xl">
      <ProfileCover seed={author.id} />

      <div className="relative px-4 pb-5 @2xl:px-6">
        {/* The avatar overlaps the cover */}
        <button
          type="button"
          className="mx-auto -mt-14 block w-fit cursor-pointer rounded-full @2xl:mx-0 @2xl:-mt-16"
        >
          <Avatar user={author} size="xl" />
        </button>

        <div className="mt-3 text-center @2xl:text-start">
          <h1
            dir="auto"
            className="text-2xl font-bold text-balance wrap-break-word text-gray-900 @2xl:text-3xl"
          >
            {name}
          </h1>

          {bio ? (
            <p
              dir="auto"
              className="mt-1 max-w-prose text-pretty wrap-break-word text-gray-700"
            >
              {bio}
            </p>
          ) : (
            isOwnProfile && (
              <p className="mt-1 text-sm text-gray-500">
                Add a short bio so people know who you are.
              </p>
            )
          )}
        </div>

        {/* Under the text on narrow cards, top-right beside the avatar on wide ones */}
        <div className="mt-4 flex flex-wrap justify-center gap-2 @2xl:absolute @2xl:inset-e-6 @2xl:top-4 @2xl:mt-0">
          <CopyLinkButton
            label="Copy profile link"
            path={profileHref(author.id)}
            className="inline-flex items-center gap-2 whitespace-nowrap"
          />

          {isOwnProfile && <EditBioButton initialBio={bio ?? ""} />}

          <form action={logout} className="flex-1 @xl:flex-none">
            <button
              type="submit"
              className="btn-secondary inline-flex w-full items-center gap-2 bg-red-100 whitespace-nowrap text-red-500 transition-colors hover:bg-red-200/70"
            >
              <LogoutIcon className="size-5 shrink-0" />
              <span>Log out</span>
            </button>
          </form>
        </div>

        {stats && (
          <ProfileStats
            postCount={stats.postCount}
            lastPostAt={stats.lastPostAt}
          />
        )}
      </div>
    </section>
  );
}
