"use client";

import { useRef, useState, type ReactNode } from "react";
import { LoungeIcon } from "./icon";
import "./service-menu.css";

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
type ServiceItem = {
  label: string;
  href: string;
  current?: boolean;
  service?: ServiceIcon;
  icon?: ReactNode;
  badgeTone?: "gold" | "red";
  badge?: string;
};

export function ServiceMenu({ items }: { items: ServiceItem[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const count = Math.ceil(items.length / 8);
  const current = Math.min(page, count - 1);
  if (!count) return null;
  return (
    <nav aria-label="서비스" className="w-full bg-background px-5 py-5">
      <div
        ref={track}
        className="lounge-service-track"
        onScroll={(event) => {
          const node = event.currentTarget;
          if (node.clientWidth)
            setPage(Math.round(node.scrollLeft / node.clientWidth));
        }}
      >
        {Array.from({ length: count }, (_, index) => (
          <ul
            key={index}
            aria-label={`서비스 ${index + 1}페이지`}
            className="grid min-h-44 min-w-0 flex-[0_0_100%] snap-start grid-cols-4 content-start gap-3"
          >
            {items.slice(index * 8, index * 8 + 8).map((item) => (
              <li key={item.href} className="min-w-0">
                <a
                  className="relative flex flex-col items-center pt-2 text-center text-xs leading-normal font-medium"
                  href={item.href}
                  aria-current={item.current ? "page" : undefined}
                >
                  <span aria-hidden className="grid size-14 place-items-center [&>*]:col-start-1 [&>*]:row-start-1">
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
        ))}
      </div>
      {count > 1 && (
        <div className="mt-4 flex h-1.5 items-center justify-center">
          {Array.from({ length: count }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`서비스 ${index + 1}페이지`}
              aria-current={current === index ? "page" : undefined}
              className="flex h-6 items-center justify-center px-0.5"
              onClick={() => {
                const node = track.current;
                if (node) node.scrollTo({ left: index * node.clientWidth });
              }}
            >
              <span
                className={
                  current === index
                    ? "h-1.5 w-[1.125rem] rounded-full bg-foreground"
                    : "size-1.5 rounded-full bg-muted-foreground/40"
                }
              />
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
