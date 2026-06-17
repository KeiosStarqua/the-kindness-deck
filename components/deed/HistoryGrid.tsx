import type { JournalEntry } from "@/lib/types/deed";
import { HistoryCard } from "./HistoryCard";

type HistoryGridProps = {
  entries: JournalEntry[];
};

export function HistoryGrid({ entries }: HistoryGridProps) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
      {entries.map((entry) => (
        <HistoryCard key={entry.id} entry={entry} />
      ))}
    </section>
  );
}