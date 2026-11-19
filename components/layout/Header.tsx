import { auth } from "@/auth";
import HeaderNav from "@/components/layout/HeaderNav";
import ProfileDropdown from "@/components/layout/ProfileDropdown";
import SearchBox from "@/components/search/SearchBox";

export default async function Header() {
  const session = await auth();

  return (
    <header className="bg-surface fixed top-0 z-50 flex h-14 w-full items-center justify-between px-4 py-1 shadow-md">
      <SearchBox />
      <HeaderNav />
      <ProfileDropdown user={session?.user} />
    </header>
  );
}
