"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HomeIcon, ListIcon, SearchIcon } from "./icons";

const ITEMS = [
  { href: "/", label: "Home", Icon: HomeIcon },
  { href: "/browse", label: "Browse", Icon: SearchIcon },
  { href: "/my-list", label: "My List", Icon: ListIcon },
];

// Floating pill nav on phones, hidden on desktop and in the player.
export function BottomNav() {
  const pathname = usePathname();
  if (pathname.startsWith("/watch")) return null;
  return (
    <nav className="fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex justify-center md:hidden">
      <div className="flex gap-1 rounded-full border border-white/10 bg-zinc-900/85 p-1.5 shadow-2xl shadow-black backdrop-blur-xl">
        {ITEMS.map(({ href, label, Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex w-20 flex-col items-center gap-0.5 rounded-full py-1.5 text-[10px] font-semibold ${
                active ? "bg-white/10 text-white" : "text-white/50"
              }`}
            >
              <Icon className="h-5 w-5" />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
