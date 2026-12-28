import type * as React from "react";
import { Heading, type HeadingLevel } from "../lib/heading";
import { cn } from "../lib/utils";
import { Button } from "./button";
import { LoungeIcon, type LoungeIconName } from "./icon";
import "./header.css";

export function Header({ title, leading, action, variant = "sub", headingLevel = 1, hideTitle = false }: {
  title: string;
  /** 제목을 화면에서 숨기고 스크린 리더에만 읽힙니다(닫기만 있는 헤더 등). */
  hideTitle?: boolean;
  /** 화면 제목이므로 기본 h1입니다. 화면 안에 겹쳐 띄우는 영역(시트 등)에서만 낮춥니다. */
  headingLevel?: HeadingLevel;
  leading?: React.ReactNode;
  action?: React.ReactNode;
  variant?: "main" | "sub" | "guest";
}) {
  return (
    <header className="flex h-12 w-full items-center gap-2.5 bg-background px-5">
      {leading}
      <Heading level={headingLevel} className={cn("min-w-0 truncate text-lg font-bold leading-tight", variant !== "sub" && "lounge-header-brand")}><span className={variant === "sub" && !hideTitle ? undefined : "sr-only"}>{title}</span></Heading>
      {action && <div className="ml-auto flex shrink-0 items-center gap-3 @max-[22.5rem]:gap-2">{action}</div>}
    </header>
  );
}

/** 헤더 아이콘 버튼 종류 → 아이콘. cart·account는 Figma 공통 Header의 lucide shopping-bag·user-round(선 1.5)입니다. */
const headerActionIcons = {
  qr: "qr",
  search: "search",
  bell: "bell",
  cart: "shopping-bag",
  account: "user-round",
} satisfies Record<string, LoungeIconName>;

/**
 * 헤더 오른쪽 아이콘 버튼.
 * - count: 숫자 배지(보유 이용권 수 등), unread: 알림 점. 둘 다 destructive 토큰 색(Figma 공통 badge #BD2C0F)으로 통일합니다.
 */
export function HeaderAction({ icon, label, count, unread, ...props }: Omit<React.ComponentProps<"button">, "children"> & {
  icon: keyof typeof headerActionIcons;
  label: string;
  count?: number;
  unread?: boolean;
}) {
  return <button type="button" {...props} aria-label={label} className={cn("relative grid size-6 place-items-center rounded-sm focus-visible:ring-2", props.className)}>
    <LoungeIcon name={headerActionIcons[icon]} strokeWidth={1.5} />
    {count !== undefined && count > 0 ? <span aria-hidden className="absolute -right-0.5 top-0 grid min-w-3.5 place-items-center rounded-full border border-background bg-destructive px-0.5 text-[0.625rem] leading-3 text-white">{count}</span>
      : unread && <span aria-hidden className="absolute right-0 top-0 size-1 rounded-full bg-destructive" />}
  </button>;
}

/** 헤더 오른쪽 글자 버튼(예: 비회원 주문조회). Figma Button Variant=Third·Size=xs에 회색 배경(muted)을 덮은 모양입니다. */
export function HeaderTextAction({ className, ...props }: Omit<React.ComponentProps<typeof Button>, "variant" | "size">) {
  return <Button type="button" variant="outline" size="xs" {...props} className={cn("bg-muted hover:bg-muted", className)} />;
}
