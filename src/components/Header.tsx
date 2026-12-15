import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent px-4 py-3 backdrop-blur-sm">
      <Link href="/" className="text-lg font-black tracking-tight">
        <span className="text-accent">▶</span> {SITE_NAME}
      </Link>
      <nav className="text-sm text-white/70">
        <Link href="/#all" className="hover:text-white">Browse</Link>
      </nav>
    </header>
  );
}
