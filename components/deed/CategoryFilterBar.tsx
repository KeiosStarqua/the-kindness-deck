"use client";

import { useState } from "react";
import type { Category } from "@/lib/types/deed";
import { FILTER_OPTIONS } from "@/lib/categories";

type CategoryFilterBarProps = {
  onFilterChange: (category: Category | "all") => void;
};

export function CategoryFilterBar({ onFilterChange }: CategoryFilterBarProps) {
  const [active, setActive] = useState<Category | "all">("all");

  return (
    <section className="mb-lg sticky top-[72px] z-30 bg-background/80 backdrop-blur-md py-sm -mx-gutter px-gutter">
      <div className="flex overflow-x-auto pb-2 scrollbar-hide gap-sm items-center">
        {FILTER_OPTIONS.map((option) => {
          const isActive = active === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                setActive(option.value);
                onFilterChange(option.value);
              }}
              className={
                isActive
                  ? "shrink-0 bg-primary text-on-primary rounded-full px-5 py-2 font-label-md text-label-md transition-transform hover:-translate-y-0.5 shadow-[0_4px_6px_-1px_rgba(45,106,79,0.2)]"
                  : "shrink-0 bg-surface-container-lowest text-on-surface rounded-full px-5 py-2 font-label-md text-label-md border border-surface-container-highest hover:bg-surface-variant transition-colors"
              }
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}