import { getSession } from "@/lib/session";
import SidebarNav from "@/components/layout/SidebarNav";

export default async function LeftSidebar() {
  const session = await getSession();

  return (
    <aside className="scroll hidden w-56 shrink-0 overflow-y-auto py-4 pl-2 md:block xl:w-69">
      <SidebarNav user={session?.user} />
    </aside>
  );
}
