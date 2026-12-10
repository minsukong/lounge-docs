import type * as React from "react";
import { cn } from "../lib/utils";
import { LoungeIcon } from "./icon";
import "./header.css";

export function Header({ title, leading, action, variant = "sub" }: {
  title: string;
  leading?: React.ReactNode;
  action?: React.ReactNode;
  variant?: "main" | "sub" | "guest";
}) {
  return (
    <header className="flex h-12 w-full items-center gap-2.5 bg-background px-5">
      {leading}
      <h2 className={cn("min-w-0 truncate text-lg font-bold leading-tight", variant !== "sub" && "lounge-header-brand")}><span className={variant === "sub" ? undefined : "sr-only"}>{title}</span></h2>
      {action && <div className="ml-auto flex shrink-0 items-center gap-3">{action}</div>}
    </header>
  );
}

export function HeaderAction({ icon, label, count, unread, ...props }: Omit<React.ComponentProps<"button">, "children"> & {
  icon: "qr" | "search" | "bell";
  label: string;
  count?: number;
  unread?: boolean;
}) {
  return <button type="button" {...props} aria-label={label} className={cn("relative grid size-6 place-items-center rounded-sm focus-visible:ring-2", props.className)}>
    <LoungeIcon name={icon} />
    {count !== undefined && count > 0 ? <span aria-hidden className="absolute -right-0.5 top-0 grid min-w-3.5 place-items-center rounded-full border border-background bg-destructive px-0.5 text-[0.625rem] leading-3 text-white">{count}</span>
      : unread && <span aria-hidden className="absolute right-0 top-0 size-1.5 rounded-full border border-background bg-destructive" />}
  </button>;
}
