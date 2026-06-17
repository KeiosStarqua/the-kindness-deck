import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export function MinimalHeader() {
  return (
    <div className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-gutter py-md max-w-container-max mx-auto">
      <Link
        href="/"
        aria-label="Quay lại"
        className="p-2 rounded-full hover:bg-surface-container-high transition-colors text-on-surface-variant flex items-center justify-center"
      >
        <Icon name="arrow_back" />
      </Link>
    </div>
  );
}