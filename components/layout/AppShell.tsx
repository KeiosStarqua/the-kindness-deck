import type { ReactNode } from "react";
import { BlobBackground } from "./BlobBackground";
import { BottomNav } from "./BottomNav";
import { TopAppBar } from "./TopAppBar";

type ActiveNav = "home" | "journal";
type ActiveTab = "daily" | "history";

type AppShellProps = {
  children: ReactNode;
  activeNav: ActiveNav;
  activeTab: ActiveTab;
  showBlobs?: boolean;
  showBottomNav?: boolean;
  showFavoriteIcon?: boolean;
  className?: string;
};

export function AppShell({
  children,
  activeNav,
  activeTab,
  showBlobs = false,
  showBottomNav = true,
  showFavoriteIcon = false,
  className = "",
}: AppShellProps) {
  return (
    <div
      className={`bg-surface text-on-surface font-body-md min-h-screen flex flex-col noise-bg relative overflow-x-hidden ${className}`}
    >
      {showBlobs && <BlobBackground />}
      <TopAppBar activeNav={activeNav} showFavoriteIcon={showFavoriteIcon} />
      <main className="flex-grow pt-[88px] pb-[100px] md:pb-xl relative z-10">
        {children}
      </main>
      {showBottomNav && <BottomNav activeTab={activeTab} />}
    </div>
  );
}