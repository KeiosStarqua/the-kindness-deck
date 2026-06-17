import { deeds } from "../data/deeds";

export function getDailyDeedId(date: Date = new Date()): string {
  const dateKey = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  return deeds[hash % deeds.length].id;
}