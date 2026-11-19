import {
  HomeIcon as HomeSolid,
  UsersIcon as UsersSolid,
} from "@heroicons/react/24/solid";
import {
  HomeIcon as HomeOutline,
  UsersIcon as UsersOutline,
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
] as const;
