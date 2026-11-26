import Link from "next/link";

type HeroIcon = React.ComponentType<React.SVGProps<SVGSVGElement>>;

type SidebarItemProps = {
  href: string;
  label: string;
  icons: { solid: HeroIcon; outline: HeroIcon };
  isActive: boolean;
};

export default function SidebarItem({
  href,
  label,
  icons,
  isActive,
}: SidebarItemProps) {
  const Icon = isActive ? icons.solid : icons.outline;

  return (
    <li>
      <Link
        href={href}
        data-ring-inset
        className={`flex w-full items-center gap-3 rounded-lg px-2 py-3 text-base font-medium transition hover:bg-blue-50 hover:text-blue-500 ${isActive ? "bg-blue-50 text-blue-500" : "text-gray-500"}`}
      >
        <Icon className="h-8 w-8 shrink-0" />
        <span>{label}</span>
      </Link>
    </li>
  );
}
