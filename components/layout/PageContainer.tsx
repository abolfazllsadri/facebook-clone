export default function PageContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-2xl space-y-4 px-4 pt-6 pb-24 md:pb-6">
      {children}
    </div>
  );
}
