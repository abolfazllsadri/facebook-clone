import { getSession } from "@/lib/session";
import HeaderNav from "@/components/layout/HeaderNav";
import ProfileDropdown from "@/components/layout/ProfileDropdown";
import SearchBox from "@/components/search/SearchBox";

export default async function Header() {
  const session = await getSession();

  return (
    <header className="bg-surface fixed top-0 z-50 flex h-14 w-full items-center justify-between px-4 py-1 shadow-md md:grid md:grid-cols-[1fr_auto_1fr]">
      <SearchBox userId={session?.user?.id ?? ""} />
      <HeaderNav />
      <div className="flex justify-end">
        <ProfileDropdown user={session?.user} />
      </div>
    </header>
  );
}
