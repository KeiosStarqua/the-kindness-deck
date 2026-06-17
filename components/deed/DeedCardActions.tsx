"use client";

import { useCallback } from "react";
import { Icon } from "@/components/ui/Icon";

const CONFETTI_COLORS = [
  "#a8e7c5",
  "#95d4b3",
  "#2d6a4f",
  "#b1f0ce",
  "#ffd9df",
];

function createParticle(x: number, y: number, color: string) {
  const particle = document.createElement("div");
  particle.className =
    "fixed w-2 h-2 rounded-full pointer-events-none z-[100]";
  particle.style.backgroundColor = color;

  const angle = Math.random() * Math.PI * 2;
  const velocity = 50 + Math.random() * 100;
  const size = 6 + Math.random() * 6;

  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;
  particle.style.left = `${x}px`;
  particle.style.top = `${y}px`;

  document.body.appendChild(particle);

  const animation = particle.animate(
    [
      { transform: "translate(0, 0) scale(1) rotate(0deg)", opacity: "1" },
      {
        transform: `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity - 150}px) scale(0) rotate(${Math.random() * 360}deg)`,
        opacity: "0",
      },
    ],
    {
      duration: 600 + Math.random() * 400,
      easing: "cubic-bezier(0.25, 1, 0.5, 1)",
      fill: "forwards",
    },
  );

  animation.onfinish = () => particle.remove();
}

export function DeedCardActions() {
  const handleComplete = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      const button = event.currentTarget;
      button.style.transform = "scale(0.96)";
      window.setTimeout(() => {
        button.style.transform = "translateY(-2px)";
      }, 150);

      const rect = button.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const topY = rect.top;

      for (let i = 0; i < 20; i++) {
        createParticle(
          centerX,
          topY,
          CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        );
      }
    },
    [],
  );

  return (
    <div className="w-full flex flex-col gap-md mt-xl z-20 px-sm">
      <button
        type="button"
        onClick={handleComplete}
        className="btn-lift w-full py-4 px-6 bg-primary-container text-on-primary-container font-label-lg text-label-lg rounded-full flex items-center justify-center gap-2 relative overflow-hidden"
      >
        <Icon name="check_circle" filled />
        Tôi đã hoàn thành
      </button>
      <button
        type="button"
        className="btn-lift w-full py-3 px-6 bg-transparent border-2 border-outline-variant text-on-surface-variant font-label-lg text-label-lg rounded-full flex items-center justify-center gap-2 hover:bg-surface-container-low transition-colors"
      >
        <Icon name="share" />
        Chia sẻ lên Story
      </button>
    </div>
  );
}