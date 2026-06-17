import Image from "next/image";
import { Icon } from "@/components/ui/Icon";

const GARDEN_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAGurJ8mhr94_0dEKOugGm6pP-ycCwIy0HK-n2q3NUDevKIgVK6iKG36wknNNLzl06HzxRvH2IqJWmkPWfyWsp1W2wS11Zz9hQ7G33r4_-7Z5a82Px_AlOJrKYSOOLhb2ya4q_qz1c9iF6tXMTJpEqntEIQOxrjXyLcLh18j0WMEsLYASgA_DIa0ppGMdl4AvbzSMkyq4Grr893U_xuorDhgRZTIMaw_K-HymWJb41EpJIcSsuAFmx1SyKGw0zI_byQwO3tmTvdCnli";

export function GardenTracker() {
  return (
    <section className="bg-surface-container-lowest rounded-xl p-lg md:p-xl mb-xl shadow-sm border border-surface-container-highest relative overflow-hidden flex flex-col md:flex-row items-center gap-lg bg-grain">
      <div className="flex-1 flex flex-col justify-center z-10 text-center md:text-left">
        <h3 className="font-headline-md text-headline-md text-on-surface mb-sm">
          Khu vườn của bạn
        </h3>
        <p className="font-body-md text-body-md text-on-surface-variant mb-md max-w-md">
          Mỗi hành động tử tế là một giọt nước nuôi dưỡng khu vườn tâm hồn. Bạn
          đang làm rất tốt!
        </p>
        <div className="inline-flex items-center gap-sm bg-primary-container/20 text-primary-container px-4 py-2 rounded-full w-fit mx-auto md:mx-0">
          <Icon name="eco" filled className="text-primary" />
          <span className="font-label-lg text-label-lg">
            Cây đang vươn mầm (Mức 2)
          </span>
        </div>
      </div>
      <div className="w-full md:w-1/2 h-48 md:h-64 rounded-lg overflow-hidden relative z-10 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.03)] border border-surface-container-low">
        <Image
          src={GARDEN_IMAGE}
          alt="Cây đang vươn mầm"
          fill
          className="object-cover hover:scale-105 transition-transform duration-700 ease-in-out"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary-fixed-dim/20 rounded-full blur-3xl z-0" />
      <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-secondary-fixed/30 rounded-full blur-2xl z-0" />
    </section>
  );
}