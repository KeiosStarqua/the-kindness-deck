"use client";

import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

const CARD_BACKS = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB6Wux0F-HnR_y_buORC1KgQY-mJVQXs90Yvm4DgLhMq7P0dPG0bHbYto8H-YmzOXpCr7N79IO_NHKkZ44sJxNmvnLgKcIQmByO7C5PYPEp878E6cK1Cj0Bq0Xt-XLW9C740F6YHN1Df78a4CKKApHXzh6FLQc-LweN4bW7aQ4QRh5oINdMgpPTy1NBEPrvpXm63ybE922O9UExugDL79MgF3EfatbfnljOPwnfuF_5pmOOV8W7nf-oQitxzn62ZXlckUjQbZVJxF8g",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAXtlj8qBXtmlengGhRF7hF42pKvDqzSsbqXhGWOyvlkgSu3It10XgPTBmfZa0lFimqanRgTyKqWetkTNMyzdmhtGzD_jR7v02SgtHqI1B6YXhuUyXkkoYhO5t74ATUFv_wTcPvF36hHMk-yXs9QmV3WRvGS-ixZEpOhyPL5AJm9PDDiG02M6T2YqGtyqe4TzMQP1bYaLqFgQboXpSJE0kV3_drMnm7iJZZQcTDk6QheGbGCgFb6WdUw0Sku9j1mO_WiZPsXUIDH-08",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCiVVl7HQw9K385xoaPGi331wpII0HDX17k1FyzkYI8p4sQ8rGoyMyjrdvkYlsf8XQYDj_8Rhwk4Bp2GisAW8qm5AY8gRavb7S8zQfThR7IMGwMlAQF8dB0QN9pDAgIOtrADKrh6ymgvrpB1C04MaGQ0PJBNQGCgXyxN6DegcJX3EtNGjyF9pdJsm13MOJf1QSK141VDpJx_ZnprOxwqPh9vjXgY-A7WHQOEmsbz2vbBFbeBiF4xuxwB_ZPcyUJgwcr6fTT8wtOPzQw",
];

type CardDeckProps = {
  dailyDeedHref: string;
};

export function CardDeck({ dailyDeedHref }: CardDeckProps) {
  return (
    <Link
      href={dailyDeedHref}
      className="relative w-full max-w-[340px] h-[480px] mb-xl flex items-center justify-center cursor-pointer group mx-auto"
      aria-label="Rút một thẻ cho hôm nay"
    >
      <div className="absolute bottom-[-20px] w-[280px] h-[40px] bg-black/10 blur-xl rounded-[100%]" />

      <div className="absolute w-[280px] h-[400px] bg-surface-container-high rounded-xl border border-surface-container-highest card-shadow deck-card-1 -rotate-[4deg] left-2 overflow-hidden">
        <Image
          src={CARD_BACKS[0]}
          alt=""
          fill
          className="object-cover opacity-30 rounded-xl"
          sizes="280px"
        />
      </div>

      <div className="absolute w-[280px] h-[400px] bg-surface-container rounded-xl border border-outline-variant card-shadow deck-card-2 rotate-[4deg] right-2 overflow-hidden">
        <Image
          src={CARD_BACKS[1]}
          alt=""
          fill
          className="object-cover opacity-50 rounded-xl"
          sizes="280px"
        />
      </div>

      <div
        className="absolute w-[290px] h-[420px] bg-surface-container-lowest rounded-xl border border-primary/10 shadow-[0_10px_30px_-5px_rgba(45,106,79,0.15)] deck-card-top group-hover:-translate-y-4 transition-transform duration-500 overflow-hidden"
        style={{ transformOrigin: "bottom center" }}
      >
        <div className="absolute inset-1 border-2 border-primary/5 rounded-lg pointer-events-none" />
        <div className="w-full h-full flex flex-col items-center justify-center p-6 relative">
          <Image
            src={CARD_BACKS[2]}
            alt=""
            fill
            className="object-cover opacity-80"
            sizes="290px"
          />
          <div className="bg-surface/80 backdrop-blur-sm px-6 py-4 rounded-xl text-center shadow-sm border border-surface-container-highest mt-auto mb-10 z-10 relative">
            <span className="font-headline-md text-headline-md text-primary block mb-1">
              Rút một thẻ
            </span>
            <span className="font-body-md text-body-md text-on-surface-variant">
              Cho hôm nay
            </span>
          </div>
        </div>
      </div>

      <Icon
        name="spark"
        className="absolute top-10 right-0 text-secondary-container text-4xl animate-pulse opacity-0 group-hover:opacity-100 transition-opacity"
      />
      <Icon
        name="auto_awesome"
        className="absolute bottom-20 left-4 text-tertiary-fixed text-2xl animate-pulse delay-150 opacity-0 group-hover:opacity-100 transition-opacity"
      />
    </Link>
  );
}