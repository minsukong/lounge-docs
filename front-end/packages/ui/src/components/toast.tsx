"use client";

import { useEffect, useState } from "react";
import { LoungeIcon } from "./icon";
import { Button } from "./button";

const icons = { success: "circle-check", info: "info", warning: "triangle-alert", error: "octagon-x", pending: "loader-circle" } as const;

export function Toast({ message, title, status, onDismiss, duration = 5000 }: {
  message: string;
  title?: string;
  status?: keyof typeof icons;
  onDismiss: () => void;
  duration?: number;
}) {
  const [lastMessage, setLastMessage] = useState(message);
  if (message && message !== lastMessage) setLastMessage(message);
  useEffect(() => {
    if (!message || duration <= 0 || status === "pending") return;
    const timer = window.setTimeout(onDismiss, duration);
    return () => window.clearTimeout(timer);
  }, [message, duration, status, onDismiss]);
  const icon = status && icons[status];
  return (
    <div aria-live={status === "error" ? "assertive" : "polite"} aria-atomic="true">
      {(message || lastMessage) && (
        <div inert={!message} aria-hidden={!message} data-open={Boolean(message)}
          onAnimationEnd={event => { if (event.target === event.currentTarget && !message) setLastMessage(""); }}
          className="fixed right-4 bottom-4 z-50 flex w-[23.875rem] max-w-[calc(100%-2rem)] items-center gap-3 rounded-[1.25rem] border bg-popover p-4 text-popover-foreground shadow-lg duration-(--motion-duration-fast) data-[open=true]:animate-in data-[open=true]:slide-in-from-bottom-2 data-[open=true]:fade-in-0 data-[open=false]:animate-out data-[open=false]:slide-out-to-bottom-2 data-[open=false]:fade-out-0">
          {icon && <LoungeIcon name={icon} aria-hidden className={status === "pending" ? "size-4 shrink-0 motion-safe:animate-spin" : "size-4 shrink-0"} />}
          <div className="min-w-0 flex-1 space-y-1">
            {title && <p className="text-sm leading-normal font-bold text-muted-foreground">{title}</p>}
            <p className="text-sm leading-normal text-muted-foreground">{message || lastMessage}</p>
          </div>
          <Button variant="ghost" size="icon-sm" aria-label="닫기" className="shrink-0" onClick={onDismiss}><LoungeIcon name="x" aria-hidden className="size-4 text-muted-foreground" /></Button>
        </div>
      )}
    </div>
  );
}
