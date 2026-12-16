import Link from "next/link";
import { ChevronRight } from "./icons";

// The ReelShorts heading. A crimson rule and a small-caps kicker sit above a
// Archivo expanded title that ends in a crimson full stop, the same stop as the wordmark.
// A hairline runs from the title to the optional link.
export function Heading({
  title,
  kicker,
  href,
  linkLabel = "See all",
  as: Tag = "h2",
  size = "section",
  aside,
}: {
  title: string;
  kicker?: string;
  href?: string;
  linkLabel?: string;
  as?: "h1" | "h2";
  size?: "section" | "page";
  aside?: React.ReactNode;
}) {
  const titleSize = size === "page" ? "text-4xl md:text-6xl" : "text-xl md:text-[1.75rem]";
  return (
    <div>
      {kicker && (
        <div className="flex items-center gap-3">
          <span className="h-px w-7 shrink-0 bg-accent" />
          <span className="t-label text-cream/45">{kicker}</span>
        </div>
      )}
      <div className={`flex items-end gap-4 ${kicker ? "mt-2.5" : ""}`}>
        <Tag className={`t-display ${titleSize}`}>
          {title}
          <span className="text-accent">.</span>
        </Tag>
        <span className="mb-[0.45em] hidden h-px min-w-6 flex-1 bg-gradient-to-r from-white/15 to-transparent sm:block" />
        {aside}
        {href && (
          <Link
            href={href}
            className="t-label group/link mb-[0.3em] ml-auto flex shrink-0 items-center gap-1 text-cream/65 transition hover:text-cream sm:ml-0"
          >
            {linkLabel}
            <ChevronRight className="h-3.5 w-3.5 text-accent transition group-hover/link:translate-x-0.5" />
          </Link>
        )}
      </div>
    </div>
  );
}
