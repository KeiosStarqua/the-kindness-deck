import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { StatChip } from "@/components/ui/StatChip";

type ActiveNav = "home" | "journal";

type TopAppBarProps = {
  activeNav: ActiveNav;
  showFavoriteIcon?: boolean;
};

export function TopAppBar({ activeNav, showFavoriteIcon = false }: TopAppBarProps) {
  return (
    <header className="bg-surface-container-low shadow-sm fixed top-0 left-0 w-full z-50 flex justify-between items-center px-gutter py-md max-w-container-max mx-auto">
      <div className="flex items-center gap-sm">
        {showFavoriteIcon && (
          <Icon
            name="favorite"
            className="text-primary text-[28px] hidden md:block"
          />
        )}
        <div className="font-headline-md text-headline-md font-bold text-primary tracking-tight">
          Bộ bài Thẻ Tích Cực
        </div>
      </div>

      <nav className="hidden md:flex items-center gap-xl">
        <Link
          href="/"
          className={
            activeNav === "home"
              ? "text-primary border-b-2 border-primary font-bold pb-1 text-label-lg font-label-lg translate-y-0.5"
              : "text-on-surface-variant font-medium pb-1 text-label-lg font-label-lg hover:text-primary-container transition-colors duration-200"
          }
        >
          Home
        </Link>
        <Link
          href="/journal"
          className={
            activeNav === "journal"
              ? "text-primary border-b-2 border-primary font-bold pb-1 text-label-lg font-label-lg translate-y-0.5"
              : "text-on-surface-variant font-medium pb-1 text-label-lg font-label-lg hover:text-primary-container transition-colors duration-200"
          }
        >
          History
        </Link>
      </nav>

      <div className="flex items-center gap-sm md:gap-md">
        <StatChip icon="local_fire_department" label="Streak: 5" variant="streak" />
        <StatChip icon="stars" label="250 pts" variant="points" />
      </div>
    </header>
  );
}