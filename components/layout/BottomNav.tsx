"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

type ActiveTab = "daily" | "history";

type BottomNavProps = {
  activeTab: ActiveTab;
};

type NavItem =
  | { id: string; label: string; icon: string; href: string; activeTab: ActiveTab }
  | { id: string; label: string; icon: string; disabled: true };

const navItems: NavItem[] = [
  {
    id: "daily",
    label: "Daily Card",
    icon: "style",
    href: "/",
    activeTab: "daily",
  },
  {
    id: "history",
    label: "History",
    icon: "history",
    href: "/journal",
    activeTab: "history",
  },
  { id: "collection", label: "Collection", icon: "auto_awesome", disabled: true },
  { id: "impact", label: "Impact", icon: "public", disabled: true },
];

export function BottomNav({ activeTab }: BottomNavProps) {
  return (
    <nav className="bg-surface-container-lowest shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-sm pb-safe pt-2 md:hidden h-[72px] rounded-t-xl">
      {navItems.map((item) => {
        if ("disabled" in item && item.disabled) {
          return (
            <span
              key={item.id}
              className="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1 opacity-60 cursor-not-allowed"
              aria-disabled="true"
            >
              <Icon name={item.icon} className="mb-1" />
              <span className="font-label-md text-label-md">{item.label}</span>
            </span>
          );
        }

        const linkItem = item as Extract<NavItem, { href: string }>;
        const isActive = linkItem.activeTab === activeTab;
        return (
          <Link
            key={item.id}
            href={linkItem.href}
            className={
              isActive
                ? "flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-4 py-1 scale-95 transition-transform duration-150"
                : "flex flex-col items-center justify-center text-on-surface-variant px-4 py-1 hover:bg-primary-fixed-dim/20 transition-all rounded-full group"
            }
          >
            <Icon name={item.icon} filled={isActive} className="mb-1 group-hover:text-primary transition-colors" />
            <span className="font-label-md text-label-md group-hover:text-primary transition-colors">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}