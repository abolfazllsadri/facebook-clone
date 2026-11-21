import { auth } from "@/auth";
import PageContainer from "@/components/layout/PageContainer";
import CreatePostBar from "@/components/create-post/CreatePostBar";
import Posts from "@/components/posts/Posts";

export default async function Home() {
  const session = await auth();

  return (
    <PageContainer>
      <CreatePostBar user={session?.user} />
      <Posts />
    </PageContainer>
  );
}
