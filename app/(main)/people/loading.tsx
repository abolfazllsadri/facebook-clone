import PageContainer from "@/components/layout/PageContainer";

export default function Loading() {
  return (
    <PageContainer>
      <div
        role="status"
        aria-label="Loading people"
        className="flex flex-col gap-2 motion-safe:animate-pulse"
      >
        {Array.from({ length: 6 }, (_, index) => (
          <div
            key={index}
            className="bg-surface flex items-center gap-3 rounded-xl p-3 shadow-2xs"
          >
            <div className="size-12 rounded-full bg-gray-200" />
            <div className="h-4 w-40 rounded bg-gray-200" />
          </div>
        ))}
      </div>
    </PageContainer>
  );
}
