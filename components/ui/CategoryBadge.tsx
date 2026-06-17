import type { Category } from "@/lib/types/deed";
import { CATEGORIES } from "@/lib/categories";

type CategoryBadgeProps = {
  category: Category;
  className?: string;
};

const tokenClasses: Record<
  (typeof CATEGORIES)[Category]["token"],
  string
> = {
  primary: "text-primary bg-primary-fixed/20",
  secondary: "text-secondary bg-secondary-fixed/30",
  tertiary: "text-tertiary bg-tertiary-fixed/30",
  "surface-tint": "text-surface-tint bg-primary-fixed/10",
};

export function CategoryBadge({ category, className = "" }: CategoryBadgeProps) {
  const config = CATEGORIES[category];
  return (
    <span
      className={`font-label-md text-label-md px-2 py-0.5 rounded-sm ${tokenClasses[config.token]} ${className}`}
    >
      {config.label}
    </span>
  );
}