"use client";

import { useEffect, useState, type ReactNode } from "react";
import { LoungeIcon } from "./icon";
import { Button } from "./button";
import { cn } from "../lib/utils";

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

/**
 * 화면 아래쪽 버튼 위에 잠깐 띄우는 어두운 안내 줄(Figma Snackbar). 놓을 자리는 화면이 정합니다(SubLayout의 notice).
 * 스스로 사라지는 시간은 기획 확정 전이라 화면에서 정합니다.
 */
export function Snackbar({ children, status, action, className }: {
  children: ReactNode;
  status?: "success" | "error";
  /** 오른쪽 글자 버튼(예: 재시도) */
  action?: { label: string; onClick?: () => void };
  className?: string;
}) {
  return (
    <div role={status === "error" ? "alert" : "status"} className={cn("flex w-full items-center gap-2 rounded-sm bg-[#333d4b] px-4 py-2 text-sm leading-normal font-medium text-white shadow-lg motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2", className)}>
      {status === "success" && <span aria-hidden className="grid size-4 shrink-0 place-items-center rounded-full bg-[#79c98b] text-accent-foreground"><LoungeIcon name="check" size={12} strokeWidth={3} /></span>}
      <p className="min-w-0 flex-1">{children}</p>
      {action && <button type="button" onClick={action.onClick} className="shrink-0 rounded-sm px-2 py-1.5 underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-white">{action.label}</button>}
    </div>
  );
}
