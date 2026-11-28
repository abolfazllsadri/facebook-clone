"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** The scroll container of the page content (desktop). Next only resets the window on navigation, so this container is sent to the top by hand.  */
export default function MainScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    ref.current?.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <main
      id="main"
      ref={ref}
      className="scroll min-w-0 flex-1 md:overflow-y-auto"
    >
      {children}
    </main>
  );
}
