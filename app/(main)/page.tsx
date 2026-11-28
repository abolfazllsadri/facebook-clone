import { requirePageUser } from "@/lib/session";
import PageContainer from "@/components/layout/PageContainer";
import CreatePostBar from "@/components/create-post/CreatePostBar";
import Posts from "@/components/posts/Posts";

export default async function Home() {
  const user = await requirePageUser();

  return (
    <PageContainer>
      <h1 className="px-1 text-2xl font-bold text-gray-900">Home feed</h1>

      <CreatePostBar user={user} />
      <Posts />
    </PageContainer>
  );
}
