export default function PostSkeleton() {
  return (
    <div className="shadow-box bg-surface rounded-xl p-4">
      <div className="mb-4 flex items-center gap-3">
        <div className="h-10 w-10 animate-pulse rounded-full bg-gray-200" />

        <div className="space-y-2">
          <div className="h-3 w-28 animate-pulse rounded bg-gray-200" />
          <div className="h-2 w-20 animate-pulse rounded bg-gray-200" />
        </div>
      </div>

      <div className="mb-2 h-3 w-full animate-pulse rounded bg-gray-200" />
      <div className="h-3 w-2/3 animate-pulse rounded bg-gray-200" />
    </div>
  );
}
