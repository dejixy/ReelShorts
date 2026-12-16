import type { Motif as MotifName } from "@/lib/catalog";

// Simple line-art symbols used as the focal image on generated posters.
const paths: Record<MotifName, React.ReactNode> = {
  ring: (
    <>
      <circle cx="50" cy="60" r="26" />
      <circle cx="50" cy="60" r="20" />
      <path d="M38 34 L50 18 L62 34 Z" />
      <path d="M44 26 L56 26" />
    </>
  ),
  crown: (
    <>
      <path d="M18 70 L22 32 L38 50 L50 24 L62 50 L78 32 L82 70 Z" />
      <path d="M18 78 L82 78" />
      <circle cx="50" cy="20" r="3" />
      <circle cx="22" cy="29" r="3" />
      <circle cx="78" cy="29" r="3" />
    </>
  ),
  rose: (
    <>
      <path d="M50 30 C36 30 32 46 42 52 C30 52 32 68 50 68 C68 68 70 52 58 52 C68 46 64 30 50 30 Z" />
      <path d="M50 38 C44 40 44 48 50 50 C56 48 56 40 50 38 Z" />
      <path d="M50 68 L50 92" />
      <path d="M50 80 C42 76 36 78 34 82 C40 84 46 84 50 80" />
    </>
  ),
  flame: (
    <>
      <path d="M50 14 C58 32 74 40 74 62 C74 78 62 88 50 88 C38 88 26 78 26 62 C26 48 36 42 40 30 C44 40 48 42 50 44 C52 34 50 24 50 14 Z" />
      <path d="M50 88 C42 88 38 80 40 72 C42 64 50 60 50 52 C56 60 60 66 60 74 C60 82 56 88 50 88 Z" />
    </>
  ),
  moon: (
    <>
      <path d="M62 18 C42 22 30 40 32 58 C34 76 50 88 68 86 C52 80 44 64 46 48 C48 34 56 24 62 18 Z" />
      <circle cx="72" cy="30" r="1.5" />
      <circle cx="80" cy="48" r="1.5" />
      <circle cx="66" cy="60" r="1" />
    </>
  ),
  key: (
    <>
      <circle cx="50" cy="28" r="14" />
      <circle cx="50" cy="28" r="6" />
      <path d="M50 42 L50 90" />
      <path d="M50 72 L60 72 M50 82 L58 82" />
    </>
  ),
  heart: (
    <>
      <path d="M50 84 C24 64 14 50 18 36 C22 22 40 20 50 34 C60 20 78 22 82 36 C86 50 76 64 50 84 Z" />
      <path d="M50 34 L44 48 L54 56 L46 70" />
    </>
  ),
  mask: (
    <>
      <path d="M16 34 C30 28 70 28 84 34 C84 58 70 76 50 78 C30 76 16 58 16 34 Z" />
      <path d="M28 46 C32 40 42 40 44 48 C38 52 32 52 28 46 Z" />
      <path d="M72 46 C68 40 58 40 56 48 C62 52 68 52 72 46 Z" />
      <path d="M40 64 C46 68 54 68 60 64" />
    </>
  ),
  star: (
    <>
      <path d="M50 14 L59 40 L86 40 L64 56 L72 84 L50 67 L28 84 L36 56 L14 40 L41 40 Z" />
      <circle cx="50" cy="52" r="8" />
    </>
  ),
};

export function Motif({ name, className = "" }: { name: MotifName; className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {paths[name]}
    </svg>
  );
}
