import type { ComponentProps, ReactNode } from "react";
import { Button } from "./button";
import { LoungeIcon } from "./icon";
import { Heading, type HeadingLevel } from "../lib/heading";
import { cn } from "../lib/utils";

type SalesChannelHeaderProps = {
  title: string;
  leading?: ReactNode;
  action?: ReactNode;
  variant?: "main" | "member" | "sub" | "checkout";
  surface?: "app" | "desktop";
  homeHref?: string;
  /** 화면 제목이므로 기본 h1입니다(공통 Header와 같음). */
  headingLevel?: HeadingLevel;
};

export function SalesChannelHeader({
  title,
  leading,
  action,
  variant = "sub",
  surface = "app",
  homeHref,
  headingLevel = 1,
}: SalesChannelHeaderProps) {
  const desktop = surface === "desktop";
  const brand = variant === "main" || variant === "member";
  const mark = (
    <span role="img" aria-label={title}
      className={cn("block bg-contain bg-left bg-no-repeat", desktop ? "h-8 w-[2.765625rem]" : "h-[1.875rem] w-[9.375rem]")}
      style={{backgroundImage: `url("${desktop ? new URL("./assets/sales-logo.svg", import.meta.url).href : new URL("./assets/sales-wordmark.svg", import.meta.url).href}")`}}
    />
  );
  return (
    <header
      className={cn("bg-background text-foreground", !brand && desktop && "border-b")}
    >
      <div
        className={cn(
          "mx-auto grid items-center",
          desktop ? "h-20 max-w-[90rem]" : "h-12 px-5",
          brand
            ? "grid-cols-[minmax(0,1fr)_auto]"
            : desktop ? "grid-cols-[1fr_minmax(0,auto)_1fr]" : "grid-cols-[auto_minmax(0,1fr)_auto]",
        )}
      >
        {brand ? (
          <div className="min-w-0">
            {leading ?? (homeHref ? <a href={homeHref}>{mark}</a> : mark)}
          </div>
        ) : (
          <>
            <div className={cn("justify-self-start", !desktop && leading && "-ms-1")}>{leading}</div>
            <Heading level={headingLevel} className={cn("truncate font-bold", desktop ? "text-center text-sm" : "text-lg leading-tight", !desktop && leading && "ps-1")}>{title}</Heading>
          </>
        )}
        <div className={cn("flex items-center justify-end", desktop ? "gap-2.5" : "gap-2")}>{action}</div>
      </div>
    </header>
  );
}

export function SalesChannelCartButton({ countLabel, className, ...props }: Omit<ComponentProps<typeof Button>, "children"> & {
  countLabel?: string;
  "aria-label": string;
}) {
  return (
    <Button variant="ghost" size="icon-sm" {...props} className={cn("relative", className)}>
      <LoungeIcon name="cart-bag" className="size-6" />
      {countLabel && (
        <span aria-hidden className="absolute top-0 left-(--sales-header-cart-count-offset) grid size-(--sales-header-cart-count-size) place-items-center rounded-full bg-(--sales-header-cart-count-background) text-(length:--sales-header-action-font-size) leading-none font-semibold text-white">
          {countLabel}
        </span>
      )}
    </Button>
  );
}

export function SalesChannelAccountActions({ member = false, onHistory, onAccount }: {
  member?: boolean;
  onHistory?: () => void;
  onAccount?: () => void;
}) {
  const chip = "h-(--sales-header-action-height) rounded-lg border-foreground bg-background px-2.5 text-(length:--sales-header-action-font-size) leading-normal font-normal";
  return (
    <>
      <Button size="xs" variant="outline" className={cn(chip, "w-(--sales-header-history-width)")} onClick={onHistory}>결제 내역</Button>
      <Button size="xs" variant="outline" className={cn(chip, member ? "w-(--sales-header-logout-width) text-(color:--sales-header-logout-color)" : "w-(--sales-header-login-width)")} onClick={onAccount}>
        {member ? "더라운지 로그아웃" : "더라운지 로그인"}
      </Button>
    </>
  );
}
