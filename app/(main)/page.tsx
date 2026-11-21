import { requirePageUser } from "@/lib/session";
import PageContainer from "@/components/layout/PageContainer";
import CreatePostBar from "@/components/create-post/CreatePostBar";
import Posts from "@/components/posts/Posts";

export default async function Home() {
  const user = await requirePageUser();

  return (
    <PageContainer>
      <CreatePostBar user={user} />
      <Posts />
    </PageContainer>
  );
}
