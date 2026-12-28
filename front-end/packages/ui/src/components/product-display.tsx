"use client";

import type { ReactNode } from "react";
import { formatDuration, useCountdown } from "../lib/use-countdown";
import { Heading, type HeadingLevel } from "../lib/heading";
import { cn } from "../lib/utils";
import { LoungeIcon } from "./icon";

export type ProductDisplayStatus = {
  /** 큰 문구: "매주 월요일 오전 10시" · "타임딜 종료" · "SOLD OUT" */
  title: string;
  /** 큰 문구 위 작은 문구: "Coming Soon!" */
  eyebrow?: string;
  /** 타이머 아이콘 + '타임딜' 표시 */
  deal?: boolean;
};

export type ProductDisplayProps = {
  /** list 가로형 · hero 큰 카드 · grid 두 줄 카드 */
  variant?: "list" | "hero" | "grid";
  /** card는 색 있는 배경 위의 흰 카드(그림자), plain은 흰 배경 위에 바로 놓습니다. */
  appearance?: "plain" | "card";
  name: string;
  subtitle?: string;
  image?: ReactNode;
  price: number;
  /** 금액 뒤 단위: "원", 옵션마다 금액이 다르면 "원부터" */
  priceUnit?: string;
  originalPrice?: number;
  discount?: string;
  /** 가격 위치. end는 상품 상세처럼 오른쪽에 둡니다. */
  priceAlign?: "start" | "end";
  /** 타임딜 남은 시간(초). 이미지 아래에 띠로 보입니다. */
  dealSeconds?: number;
  /** 판매 예정·종료·품절. 카드 전체를 흐리게 덮습니다. */
  status?: ProductDisplayStatus;
  /** 넣으면 카드 전체가 링크가 됩니다. action과 함께 쓰지 않습니다. */
  href?: string;
  action?: ReactNode;
  className?: string;
  headingLevel?: HeadingLevel;
};

const won = new Intl.NumberFormat("ko-KR");

/** 이미지 아래에 겹치는 타임딜 띠(남은 시간). 부모가 relative여야 합니다. */
export function ProductDealBar({ seconds }: { seconds: number }) {
  const remaining = useCountdown(seconds) ?? 0;
  return (
    <div className="absolute inset-x-0 bottom-0 flex h-8 items-stretch bg-black/60 text-white">
      <span className="grid w-18 shrink-0 place-items-center bg-primary text-xs font-bold">타임딜</span>
      <span className="flex min-w-0 flex-1 items-center justify-center gap-2">
        <LoungeIcon name="timer" size={16} aria-hidden />
        <time className="text-lg leading-none font-bold tracking-wide tabular-nums">{formatDuration(remaining).replaceAll(":", " : ")}</time>
      </span>
      <span className="grid shrink-0 place-items-center pr-5 text-xs @max-[22.5rem]:pr-2">남음</span>
    </div>
  );
}

/** 상품 가격 한 묶음: 정가(취소선) + 판매가 + 할인율 */
export function ProductPrice({ price, unit = "원", originalPrice, discount, align = "start", size = "default", className }: {
  price: number;
  unit?: string;
  originalPrice?: number;
  discount?: string;
  align?: "start" | "end";
  size?: "default" | "lg";
  className?: string;
}) {
  return (
    <div className={cn("leading-normal", align === "end" && "text-right", className)}>
      {originalPrice !== undefined && <del className="block text-xs text-muted-foreground"><span className="sr-only">정가 </span>{won.format(originalPrice)}원</del>}
      <p className={size === "lg" ? "text-xl" : "text-base"}>
        <strong>{won.format(price)}</strong>{unit}
        {discount && <strong className="ms-1.5 text-destructive">{discount}</strong>}
      </p>
    </div>
  );
}

export function ProductDisplay({
  variant = "list",
  appearance = "plain",
  name,
  subtitle,
  image,
  price,
  priceUnit,
  originalPrice,
  discount,
  priceAlign = "start",
  dealSeconds,
  status,
  href,
  action,
  className,
  headingLevel = 3,
}: ProductDisplayProps) {
  const list = variant === "list";
  const card = appearance === "card";
  const body = (
    <div aria-hidden={status ? true : undefined} className={cn("flex min-w-0 flex-1", list ? "items-stretch gap-4" : "flex-col gap-4", card && "p-3", status && "blur-[3px]")}>
      {image && (
        <div className={cn("relative shrink-0 overflow-hidden rounded-md [&_img]:block [&_img]:size-full [&_img]:object-cover",
          list ? "size-25" : variant === "hero" ? "aspect-[335/218] w-full" : "aspect-square w-full")}>
          {image}
          {dealSeconds !== undefined && <ProductDealBar seconds={dealSeconds} />}
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        {subtitle && <p className="text-xs leading-normal break-keep text-muted-foreground">{subtitle}</p>}
        <Heading level={headingLevel} className={cn("leading-normal break-keep", variant === "hero" ? "text-lg font-bold" : "text-base font-medium")}>{name}</Heading>
        <div className={cn("mt-auto flex flex-col gap-1", variant === "hero" ? "pt-3" : "pt-2", priceAlign === "end" && "items-end")}>
          <ProductPrice price={price} unit={priceUnit} originalPrice={originalPrice} discount={discount} align={priceAlign} size={variant === "hero" ? "lg" : "default"} />
          {action}
        </div>
      </div>
    </div>
  );
  const frame = cn("relative flex h-full w-full min-w-0 text-foreground", card && "overflow-hidden rounded-md bg-card shadow-[0_4px_12px_rgba(0,0,0,0.12)]");
  return (
    <article data-variant={variant} className={cn("w-full min-w-0", className)}>
      {href && !status
        ? <a href={href} className={cn(frame, "pressable outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)")}>{body}</a>
        : <div className={frame}>{body}{status && <ProductStatusOverlay name={name} status={status} rounded={!card} />}</div>}
    </article>
  );
}

function ProductStatusOverlay({ name, status, rounded }: { name: string; status: ProductDisplayStatus; rounded: boolean }) {
  return (
    <div className={cn("absolute inset-0 flex flex-col items-center justify-center gap-1 bg-black/50 p-3 text-center leading-normal text-white", rounded && "rounded-md")}>
      <span className="sr-only">{name}</span>
      {status.deal && <span className="mb-1 flex items-center gap-1 text-xs font-bold"><LoungeIcon name="timer" size={16} aria-hidden />타임딜</span>}
      {status.eyebrow && <span className="text-sm">{status.eyebrow}</span>}
      <strong className="text-2xl break-keep">{status.title}</strong>
    </div>
  );
}
