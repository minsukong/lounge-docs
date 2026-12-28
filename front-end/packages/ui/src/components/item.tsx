import type * as React from "react";
import { Heading, type HeadingLevel } from "../lib/heading";
import { cn } from "../lib/utils";
import { LoungeIcon } from "./icon";

export function Item({ className, variant = "outline", size = "default", ...props }: React.ComponentProps<"article"> & {
  variant?: "default" | "outline" | "muted";
  size?: "default" | "sm" | "xs";
}) {
  return <article className={cn("flex w-full items-start gap-2.5 rounded-lg border border-transparent text-sm",
    { default: "px-3 py-2.5", sm: "px-2.5 py-2", xs: "px-2 py-1.5" }[size], variant === "outline" && "border-border", variant === "muted" && "bg-muted", className)} {...props} />;
}

export function ItemContent({ title, headingLevel = 3, children }: { title: React.ReactNode; headingLevel?: HeadingLevel; children?: React.ReactNode }) {
  return <div className="grid min-w-0 flex-1 gap-1"><Heading level={headingLevel} className="font-medium">{title}</Heading>{children && <div className="text-sm text-muted-foreground">{children}</div>}</div>;
}

/** 설정·메뉴 목록 한 묶음. 제목(선택) 아래에 ItemRow를 쌓고, divided면 구분선으로 나눕니다. */
export function ItemList({ title, headingLevel = 2, divided = false, className, children }: { title?: React.ReactNode; headingLevel?: HeadingLevel; divided?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <section className={cn("min-w-0", className)}>
      {title && <Heading level={headingLevel} className="pb-2 text-lg leading-normal font-bold">{title}</Heading>}
      <ul className={cn(divided && "divide-y")}>{children}</ul>
    </section>
  );
}

/**
 * 설정 목록 한 줄: 이름(+설명) · 오른쪽 값이나 스위치 · 화살표.
 * onClick이나 href가 있으면 줄 전체가 눌리고 화살표가 붙습니다. 스위치처럼 따로 누르는 요소는 trailing에 넣습니다.
 */
export function ItemRow({ icon, label, description, value, trailing, href, onClick, disabled, className }: {
  icon?: React.ReactNode;
  label: React.ReactNode;
  description?: React.ReactNode;
  value?: React.ReactNode;
  trailing?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}) {
  const body = (
    <>
      {icon && <span aria-hidden className="grid size-9 shrink-0 place-items-center">{icon}</span>}
      <span className="min-w-0 flex-1">
        <span className="block text-base leading-normal">{label}</span>
        {description && <span className="block text-sm leading-normal text-muted-foreground">{description}</span>}
      </span>
      {value && <span className="shrink-0 text-sm text-muted-foreground">{value}</span>}
      {trailing}
      {(href || onClick) && <LoungeIcon name="chevron-right" size={20} className="shrink-0 text-muted-foreground" />}
    </>
  );
  const row = cn("flex min-h-10 w-full items-center gap-3 py-2 text-left outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) disabled:opacity-50", className);
  return (
    <li>
      {href ? <a href={href} className={row}>{body}</a> : onClick ? <button type="button" onClick={onClick} disabled={disabled} className={row}>{body}</button> : <div className={cn(row, disabled && "opacity-50")}>{body}</div>}
    </li>
  );
}
