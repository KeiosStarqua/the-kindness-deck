import { AppShell } from "@/components/layout/AppShell";
import { CardDeck } from "@/components/deed/CardDeck";
import { DailyHero } from "@/components/deed/DailyHero";
import { DrawCardButton } from "@/components/deed/DrawCardButton";
import { getDailyDeedId } from "@/lib/utils/daily-deed";

export default function HomePage() {
  const dailyDeedId = getDailyDeedId();
  const dailyDeedHref = `/deed/${dailyDeedId}`;

  return (
    <AppShell
      activeNav="home"
      activeTab="daily"
      showBlobs
      showFavoriteIcon={false}
    >
      <div className="flex flex-col items-center justify-center px-gutter">
        <DailyHero />
        <CardDeck dailyDeedHref={dailyDeedHref} />
        <DrawCardButton href={dailyDeedHref} />
      </div>
    </AppShell>
  );
}