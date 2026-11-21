import PageContainer from "@/components/layout/PageContainer";
import PostsSkeleton from "@/components/posts/PostsSkeleton";
import ProfileSkeleton from "@/components/profile/ProfileSkeleton";

export default function Loading() {
  return (
    <PageContainer>
      <ProfileSkeleton />
      <PostsSkeleton count={2} />
    </PageContainer>
  );
}
