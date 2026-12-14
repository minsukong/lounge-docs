"use client";

import type { ReactNode } from "react";
import { cn } from "../lib/utils";
import { LoungeIcon } from "./icon";
import { Swiper, SwiperContent, SwiperSlide, useSwiper } from "./swiper";

export type ServiceIcon =
  | "lounge"
  | "dining"
  | "limousine"
  | "train"
  | "esim"
  | "fast-track"
  | "tour"
  | "brunch"
  | "golf-coffee"
  | "airport-coffee"
  | "valet"
  | "hotel";
export type ServiceItem = {
  label: string;
  href: string;
  current?: boolean;
  service?: ServiceIcon;
  icon?: ReactNode;
  badgeTone?: "gold" | "red";
  badge?: string;
};

/**
 * 서비스 메뉴(3D 아이콘 4열 × 2줄, 8개씩 넘김). 기본 여백은 Figma Service Menu(375 폭, 사방 20px)입니다.
 * 넘기기는 공통 Swiper(터치·마우스 끌기·키보드 좌우)를 씁니다.
 * 아이콘은 화면 폭에 따라 56px → 84px(Figma Tablet)로 커지고, 글자 크기는 모바일과 같습니다(아주 좁은 폭만 11px).
 * 메인처럼 이미 좌우 여백이 있는 본문에 넣을 때는 className으로 여백을 덜어 냅니다(예: "p-0").
 */
export function ServiceMenu({ items, className }: { items: ServiceItem[]; className?: string }) {
  const count = Math.ceil(items.length / 8);
  if (!count) return null;
  return (
    <nav aria-label="서비스" className={cn("w-full bg-background px-5 py-5", className)}>
      <Swiper opts={{ align: "start" }} aria-label="서비스 메뉴">
        <SwiperContent className="ml-0">
          {Array.from({ length: count }, (_, index) => (
            <SwiperSlide key={index} className="pl-0" aria-label={`${index + 1} / ${count}`}>
              <ul
                aria-label={`서비스 ${index + 1}페이지`}
                className="grid min-h-(--fluid-service-page-min-h) grid-cols-4 content-start gap-3"
              >
                {items.slice(index * 8, index * 8 + 8).map((item) => (
                  <li key={item.href} className="min-w-0">
                    <a
                      className="relative flex flex-col items-center pt-2 text-center text-xs leading-normal font-medium whitespace-nowrap @max-[22.5rem]:text-[0.6875rem] @max-[22.5rem]:tracking-[-0.02em]"
                      href={item.href}
                      draggable={false}
                      aria-current={item.current ? "page" : undefined}
                    >
                      <span aria-hidden className="grid size-(--fluid-service-icon) place-items-center [&>*]:col-start-1 [&>*]:row-start-1">
                        {item.service && <LoungeIcon name={`service-${item.service}`} className="size-full" />}
                        {item.icon}
                      </span>
                      {item.label}
                      {item.badge && (
                        <span data-tone={item.badgeTone ?? "gold"} className="absolute top-0 left-[63%] rounded-sm bg-[#ba996e] px-1 text-[.625rem] leading-[.9375rem] text-white data-[tone=red]:bg-destructive">
                          {item.badge}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </SwiperSlide>
          ))}
        </SwiperContent>
        {count > 1 && <ServiceMenuPages count={count} />}
      </Swiper>
    </nav>
  );
}

/** 페이지 점(누르면 해당 페이지로 이동). */
function ServiceMenuPages({ count }: { count: number }) {
  const { api, selectedIndex } = useSwiper();
  return (
    <div className="mt-4 flex h-1.5 items-center justify-center">
      {Array.from({ length: count }, (_, index) => (
        <button
          key={index}
          type="button"
          aria-label={`서비스 ${index + 1}페이지`}
          aria-current={selectedIndex === index ? "page" : undefined}
          className="flex h-6 items-center justify-center px-0.5"
          onClick={() => api?.scrollTo(index)}
        >
          <span
            className={
              selectedIndex === index
                ? "h-1.5 w-[1.125rem] rounded-full bg-foreground"
                : "size-1.5 rounded-full bg-muted-foreground/40"
            }
          />
        </button>
      ))}
    </div>
  );
}
