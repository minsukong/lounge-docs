import type { ReactNode } from "react";
import { cn } from "../lib/utils";

/** 안내·유의사항 글머리표 목록(제휴카드 혜택 안내, 이용안내, 상품소개 등). */
export function BulletList({ items, marker = "dot", className }: {
  items: ReactNode[];
  /** dot은 점, dash는 짧은 줄 */
  marker?: "dot" | "dash";
  className?: string;
}) {
  return (
    <ul className={cn("grid gap-2 text-sm leading-normal", className)}>
      {items.map((item, index) => (
        <li key={index} className="flex gap-2">
          <span aria-hidden className={cn("shrink-0 bg-current opacity-60", marker === "dot" ? "mt-[0.55em] ml-1 size-1 rounded-full" : "mt-[0.7em] h-px w-1.5")} />
          <span className="min-w-0 flex-1 break-keep">{item}</span>
        </li>
      ))}
    </ul>
  );
}
