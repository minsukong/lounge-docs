import type * as React from "react";
import { cn } from "../lib/utils";
import { Bubble } from "./bubble";

export function Message({ sender, children, footer, avatar, outgoing = false, showSender = true }: {
  sender: string; children: React.ReactNode; footer?: React.ReactNode; avatar?: React.ReactNode; outgoing?: boolean; showSender?: boolean;
}) {
  return <article aria-label={sender} className={cn("flex w-full items-end gap-2", outgoing && "flex-row-reverse")}>
    {avatar && <div className="size-12 shrink-0 overflow-hidden rounded-full bg-muted [&_img]:size-full [&_img]:object-cover">{avatar}</div>}
    <div className={cn("flex min-w-0 max-w-[85%] flex-col gap-1", outgoing && "items-end")}>
      {showSender && <span className="text-xs font-medium text-muted-foreground">{sender}</span>}
      <Bubble tone={outgoing ? "primary" : "secondary"} className={outgoing ? "bg-blue-700 text-white" : "bg-transparent px-0"}>{children}</Bubble>
      {footer && <footer className="text-xs text-muted-foreground">{footer}</footer>}
    </div>
  </article>;
}
