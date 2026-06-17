import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export function EmptyHistory() {
  return (
    <section className="flex flex-col items-center justify-center py-xxl text-center">
      <div className="w-24 h-24 bg-surface-container-high rounded-full flex items-center justify-center mb-md shadow-inner">
        <Icon name="history_edu" className="text-[48px] text-outline" />
      </div>
      <h3 className="font-headline-md text-headline-md text-on-surface mb-xs">
        Chưa có thẻ nào
      </h3>
      <p className="font-body-md text-body-md text-on-surface-variant mb-lg">
        Bắt đầu hành trình tử tế ngay hôm nay!
      </p>
      <Link
        href="/"
        className="bg-primary text-on-primary font-label-lg text-label-lg px-6 py-3 rounded-full hover:-translate-y-0.5 transition-transform shadow-[0_4px_6px_-1px_rgba(45,106,79,0.2)]"
      >
        Rút thẻ mới
      </Link>
    </section>
  );
}