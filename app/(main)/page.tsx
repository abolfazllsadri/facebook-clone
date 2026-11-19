import { auth } from "@/auth";
import CreatePostBar from "@/components/create-post/CreatePostBar";
import Posts from "@/components/posts/Posts";

export default async function Home() {
  const session = await auth();

  return (
    <div className="mx-auto w-full max-w-3xl space-y-4 px-4 pt-6 pb-24 md:pb-6 lg:px-8">
      <CreatePostBar user={session?.user} />
      <Posts />
    </div>
  );
}
