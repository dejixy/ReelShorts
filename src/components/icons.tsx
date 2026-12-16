// Small inline icons (stroke = currentColor)
type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const HomeIcon = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" {...base} className={className}><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></svg>
);
export const SearchIcon = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" {...base} className={className}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
);
export const ListIcon = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" {...base} className={className}><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" /></svg>
);
export const PlusIcon = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" {...base} className={className}><path d="M12 5v14M5 12h14" /></svg>
);
export const CheckIcon = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" {...base} className={className}><path d="m5 12 5 5L20 7" /></svg>
);
export const PlayIcon = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" /></svg>
);
export const EyeIcon = ({ className = "h-3.5 w-3.5" }: P) => (
  <svg viewBox="0 0 24 24" {...base} className={className}><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
);
export const ChevronLeft = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" {...base} className={className}><path d="m15 18-6-6 6-6" /></svg>
);
export const ChevronRight = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" {...base} className={className}><path d="m9 18 6-6-6-6" /></svg>
);
export const LockIcon = ({ className = "h-4 w-4" }: P) => (
  <svg viewBox="0 0 24 24" {...base} className={className}><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
);
export const GridIcon = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" {...base} className={className}><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
);
export const ShareIcon = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" {...base} className={className}><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v14" /></svg>
);
export const VolumeIcon = ({ muted, className = "h-5 w-5" }: P & { muted: boolean }) => (
  <svg viewBox="0 0 24 24" {...base} className={className}>
    <path d="M11 5 6 9H3v6h3l5 4z" />
    {muted ? <path d="m22 9-6 6M16 9l6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />}
  </svg>
);
export const ChartIcon = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" {...base} className={className}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>
);
export const ArrowUp = ({ className = "h-3 w-3" }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M12 5 4 15h16z" /></svg>
);
export const ArrowDown = ({ className = "h-3 w-3" }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M12 19 4 9h16z" /></svg>
);
