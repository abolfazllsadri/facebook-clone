import PageContainer from "@/components/layout/PageContainer";
import PostsSkeleton from "@/components/posts/PostsSkeleton";

export default function Loading() {
  return (
    <PageContainer>
      <PostsSkeleton count={15} />
    </PageContainer>
  );
}
