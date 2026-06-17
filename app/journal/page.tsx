"use client";

import { useMemo, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { CategoryFilterBar } from "@/components/deed/CategoryFilterBar";
import { EmptyHistory } from "@/components/deed/EmptyHistory";
import { GardenTracker } from "@/components/deed/GardenTracker";
import { HistoryGrid } from "@/components/deed/HistoryGrid";
import { journalEntries } from "@/lib/data/journal";
import type { Category } from "@/lib/types/deed";

export default function JournalPage() {
  const [filter, setFilter] = useState<Category | "all">("all");

  const filteredEntries = useMemo(() => {
    if (filter === "all") {
      return journalEntries;
    }
    return journalEntries.filter((entry) => entry.category === filter);
  }, [filter]);

  return (
    <AppShell activeNav="journal" activeTab="history" showFavoriteIcon>
      <div className="px-gutter max-w-container-max mx-auto w-full">
        <div className="mt-lg mb-xl">
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-xs">
            Nhật ký Tử tế
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Nhìn lại những hành động nhỏ bé đã tạo nên thay đổi lớn.
          </p>
        </div>

        <GardenTracker />
        <CategoryFilterBar onFilterChange={setFilter} />

        {filteredEntries.length > 0 ? (
          <HistoryGrid entries={filteredEntries} />
        ) : (
          <EmptyHistory />
        )}
      </div>
    </AppShell>
  );
}