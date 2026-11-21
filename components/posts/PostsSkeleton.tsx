export default function PostsSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div role="status" aria-label="Loading posts" className="space-y-4">
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className="shadow-box bg-surface rounded-xl p-4 motion-safe:animate-pulse"
        >
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-gray-200" />
            <div className="space-y-2">
              <div className="h-3 w-32 rounded bg-gray-200" />
              <div className="h-3 w-16 rounded bg-gray-200" />
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <div className="h-3 w-full rounded bg-gray-200" />
            <div className="h-3 w-2/3 rounded bg-gray-200" />
          </div>
        </div>
      ))}
    </div>
  );
}
