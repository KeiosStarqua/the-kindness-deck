import Link from "next/link";
import type { JournalEntry } from "@/lib/types/deed";
import { CATEGORIES } from "@/lib/categories";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { Icon } from "@/components/ui/Icon";

type HistoryCardProps = {
  entry: JournalEntry;
};

const ribbonClasses: Record<
  (typeof CATEGORIES)[JournalEntry["category"]]["token"],
  string
> = {
  primary: "bg-primary",
  secondary: "bg-secondary-container",
  tertiary: "bg-tertiary-container",
  "surface-tint": "bg-surface-tint",
};

const iconBgClasses: Record<
  (typeof CATEGORIES)[JournalEntry["category"]]["token"],
  string
> = {
  primary: "bg-primary-fixed/30 text-primary",
  secondary: "bg-secondary-fixed/50 text-secondary",
  tertiary: "bg-tertiary-fixed/40 text-tertiary",
  "surface-tint": "bg-primary-fixed/20 text-surface-tint",
};

const arrowHoverClasses: Record<
  (typeof CATEGORIES)[JournalEntry["category"]]["token"],
  string
> = {
  primary: "group-hover:text-primary",
  secondary: "group-hover:text-secondary",
  tertiary: "group-hover:text-tertiary",
  "surface-tint": "group-hover:text-surface-tint",
};

export function HistoryCard({ entry }: HistoryCardProps) {
  const config = CATEGORIES[entry.category];

  return (
    <Link
      href={`/deed/${entry.deedId}`}
      className="bg-surface-container-lowest rounded-xl p-md flex flex-col relative overflow-hidden border border-surface-container-highest hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.05)] hover:-translate-y-1 transition-all duration-300 bg-grain group cursor-pointer"
    >
      <div
        className={`absolute top-0 left-0 w-full h-1 ${ribbonClasses[config.token]} opacity-80 group-hover:opacity-100 transition-opacity`}
      />
      <div className="flex justify-between items-start mb-sm">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center ${iconBgClasses[config.token]}`}
        >
          <Icon name={entry.icon} />
        </div>
        <span className="font-label-md text-label-md text-on-surface-variant bg-surface-container-low px-2 py-1 rounded">
          {entry.dateLabel}
        </span>
      </div>
      <h4 className="font-headline-md text-headline-md text-on-surface mb-xs leading-tight">
        {entry.title}
      </h4>
      <div className="mt-auto pt-md flex items-center justify-between">
        <CategoryBadge category={entry.category} />
        <Icon
          name="arrow_forward"
          className={`text-outline-variant text-[20px] transition-colors ${arrowHoverClasses[config.token]}`}
        />
      </div>
    </Link>
  );
}