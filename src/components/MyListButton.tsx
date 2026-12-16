"use client";

import { toggleMyList, useMyList } from "@/lib/store";
import { track } from "@/lib/track";
import { CheckIcon, PlusIcon } from "./icons";

export function MyListButton({
  slug,
  variant = "pill",
  className = "",
}: {
  slug: string;
  variant?: "pill" | "icon";
  className?: string;
}) {
  const inList = useMyList().includes(slug);
  const onClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!inList) track("my_list_add", { series: slug });
    toggleMyList(slug);
  };
  const Icon = inList ? CheckIcon : PlusIcon;

  if (variant === "icon") {
    return (
      <button onClick={onClick} aria-label={inList ? "Remove from My List" : "Add to My List"} className={className}>
        <Icon className="h-6 w-6" />
        <span className="text-[10px] font-semibold">{inList ? "Saved" : "Save"}</span>
      </button>
    );
  }
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center gap-2 rounded-full border-2 border-cream/25 px-5 py-3 font-bold transition hover:border-cream/60 ${className}`}
    >
      <Icon className="h-5 w-5" />
      {inList ? "Saved" : "Save"}
    </button>
  );
}
