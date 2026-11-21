import RelativeTime from "@/components/ui/RelativeTime";

type ProfileStatsProps = {
  postCount: number;
  lastPostAt: string | null;
};

export default function ProfileStats({
  postCount,
  lastPostAt,
}: ProfileStatsProps) {
  return (
    <dl className="mt-5 flex flex-wrap justify-center gap-x-8 gap-y-2 border-t border-gray-200 pt-4 @2xl:justify-start">
      <Stat label={postCount === 1 ? "Post" : "Posts"} value={postCount} />

      {lastPostAt && (
        <Stat
          label="Last post"
          value={<RelativeTime date={lastPostAt} tooltipPosition="top" />}
        />
      )}
    </dl>
  );
}

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-2">
      <dd className="order-1 text-lg font-bold text-gray-900">{value}</dd>
      <dt className="order-2 text-sm text-gray-500">{label}</dt>
    </div>
  );
}
