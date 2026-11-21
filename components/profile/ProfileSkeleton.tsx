export default function ProfileSkeleton() {
  return (
    <section
      role="status"
      aria-label="Loading profile"
      className="shadow-box bg-surface @container overflow-hidden rounded-xl motion-safe:animate-pulse"
    >
      <div className="h-32 bg-gray-200 @2xl:h-48" />

      <div className="px-4 pb-5 @2xl:px-6">
        {/* Match the size of your Avatar "xl" */}
        <div className="border-surface mx-auto -mt-14 size-35 rounded-full border-4 bg-gray-300 @2xl:mx-0 @2xl:-mt-16" />

        <div className="mt-3 flex flex-col items-center gap-2 @2xl:items-start">
          <div className="h-7 w-48 rounded bg-gray-200" />
          <div className="h-4 w-64 max-w-full rounded bg-gray-200" />
        </div>

        <div className="mt-5 flex justify-center gap-8 border-t border-gray-200 pt-4 @2xl:justify-start">
          <div className="h-5 w-20 rounded bg-gray-200" />
          <div className="h-5 w-28 rounded bg-gray-200" />
        </div>
      </div>
    </section>
  );
}
