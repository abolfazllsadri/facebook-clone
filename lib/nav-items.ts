import {
  HomeIcon as HomeSolid,
  UsersIcon as UsersSolid,
  BookmarkIcon as BookmarkSolid,
} from "@heroicons/react/24/solid";
import {
  HomeIcon as HomeOutline,
  UsersIcon as UsersOutline,
  BookmarkIcon as BookmarkOutline,
} from "@heroicons/react/24/outline";

export const navItems = [
  {
    href: "/",
    label: "Home",
    icons: { solid: HomeSolid, outline: HomeOutline },
  },
  {
    href: "/people",
    label: "People",
    icons: { solid: UsersSolid, outline: UsersOutline },
  },
  {
    href: "/saved",
    label: "Saved",
    icons: { solid: BookmarkSolid, outline: BookmarkOutline },
  },
] as const;
