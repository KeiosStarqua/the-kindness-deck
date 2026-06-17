import Image from "next/image";
import type { Deed } from "@/lib/types/deed";
import { Icon } from "@/components/ui/Icon";
import { QuoteBlock } from "./QuoteBlock";

type DeedCardProps = {
  deed: Deed;
};

const ribbonClasses: Record<Deed["category"], string> = {
  ban_than: "bg-primary-container",
  nguoi_than: "bg-secondary-container",
  cong_dong: "bg-tertiary-container",
  cong_viec: "bg-surface-tint",
};

const headerClasses: Record<Deed["category"], string> = {
  ban_than: "text-primary",
  nguoi_than: "text-secondary",
  cong_dong: "text-tertiary",
  cong_viec: "text-surface-tint",
};

export function DeedCard({ deed }: DeedCardProps) {
  return (
    <article className="w-full bg-surface-container-lowest rounded-3xl shadow-level-3 relative overflow-hidden flex flex-col">
      <div className="grain-overlay rounded-3xl" />
      <div className={`h-2 w-full ${ribbonClasses[deed.category]} absolute top-0 left-0`} />
      <div className="p-lg flex flex-col gap-lg z-20 relative mt-sm">
        <header className={`flex items-center gap-2 ${headerClasses[deed.category]}`}>
          <Icon name={deed.icon} filled size={20} />
          <span className="font-label-lg text-label-lg uppercase tracking-wider">
            {deed.categoryColorLabel}
          </span>
        </header>

        <figure className="w-full h-48 md:h-56 bg-surface-container rounded-2xl overflow-hidden relative flex items-center justify-center shadow-level-2">
          <Image
            src={deed.illustrationUrl}
            alt={deed.title}
            fill
            className="object-cover opacity-90 mix-blend-multiply"
            sizes="(max-width: 768px) 100vw, 448px"
            priority
          />
        </figure>

        <section className="flex flex-col gap-sm text-center px-sm">
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
            {deed.title}
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">
            {deed.description}
          </p>
        </section>

        {deed.quote && <QuoteBlock quote={deed.quote} />}
      </div>
    </article>
  );
}