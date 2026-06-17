import { Icon } from "./Icon";

type StatChipProps = {
  icon: string;
  label: string;
  variant?: "streak" | "points";
};

export function StatChip({ icon, label, variant = "streak" }: StatChipProps) {
  if (variant === "points") {
    return (
      <div className="flex items-center gap-xs text-primary bg-primary-fixed px-3 py-1 rounded-full">
        <Icon name={icon} size={18} />
        <span className="font-label-md text-label-md">{label}</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-xs text-on-surface-variant bg-surface-container-high px-3 py-1 rounded-full">
      <Icon name={icon} size={18} className="text-secondary" />
      <span className="font-label-md text-label-md">{label}</span>
    </div>
  );
}