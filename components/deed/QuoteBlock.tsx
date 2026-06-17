import { Icon } from "@/components/ui/Icon";

type QuoteBlockProps = {
  quote: {
    text: string;
    author: string;
  };
};

export function QuoteBlock({ quote }: QuoteBlockProps) {
  return (
    <blockquote className="mt-md bg-surface-container-low p-md rounded-xl border border-surface-container-highest shadow-level-2 relative">
      <Icon
        name="format_quote"
        className="absolute -top-3 -left-2 text-tertiary-container opacity-20 text-[40px]"
      />
      <p className="font-body-md text-body-md italic text-on-surface-variant text-center relative z-10">
        &ldquo;{quote.text}&rdquo;
      </p>
      <footer className="font-label-md text-label-md text-center text-outline mt-2">
        — {quote.author}
      </footer>
    </blockquote>
  );
}