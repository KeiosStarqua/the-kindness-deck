import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  icon?: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  "aria-disabled"?: boolean;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-on-primary hover-lift shadow-[0_4px_6px_-1px_rgba(45,106,79,0.2)]",
  secondary:
    "bg-transparent border-2 border-outline-variant text-on-surface-variant hover:bg-surface-container-low btn-lift",
  ghost: "bg-transparent text-on-surface-variant hover:bg-surface-container-high",
};

export function Button({
  children,
  variant = "primary",
  className = "",
  icon,
  href,
  onClick,
  type = "button",
  disabled,
  "aria-disabled": ariaDisabled,
}: ButtonProps) {
  const classes = `font-label-lg text-label-lg px-6 py-3 rounded-full flex items-center justify-center gap-2 transition-colors ${variantClasses[variant]} ${className}`;

  if (href && !disabled && !ariaDisabled) {
    return (
      <Link href={href} className={classes}>
        {icon}
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-disabled={ariaDisabled}
    >
      {icon}
      {children}
    </button>
  );
}