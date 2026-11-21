import PageContainer from "@/components/layout/PageContainer";

export default function Loading() {
  return (
    <PageContainer>
      <div
        role="status"
        aria-label="Loading people"
        className="shadow-box bg-surface divide-y divide-gray-200 rounded-xl motion-safe:animate-pulse"
      >
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="flex items-center gap-3 p-3">
            <div className="size-12 rounded-full bg-gray-200" />
            <div className="h-4 w-40 rounded bg-gray-200" />
          </div>
        ))}
      </div>
    </PageContainer>
  );
}
