import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

type DrawCardButtonProps = {
  href: string;
};

export function DrawCardButton({ href }: DrawCardButtonProps) {
  return (
    <Link
      href={href}
      className="bg-primary text-on-primary font-label-lg text-label-lg px-8 py-4 rounded-full hover-lift flex items-center space-x-2 relative overflow-hidden group mx-auto"
    >
      <span className="relative z-10">Rút bài ngay</span>
      <Icon
        name="arrow_forward"
        className="relative z-10 transition-transform group-hover:translate-x-1"
      />
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shimmer_1.5s_infinite]" />
    </Link>
  );
}