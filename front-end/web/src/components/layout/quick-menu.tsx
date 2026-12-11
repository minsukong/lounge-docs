"use client";

import { useEffect, useId, useRef, useState } from "react";
import { FloatingButton } from "@lounge/ui/floating-button";
import { LoungeIcon } from "@lounge/ui/icon";
import { quickMenuItems } from "./quick-menu.data";

/** 메인 화면 하단의 퀵 메뉴: 버튼을 누르면 딤 위에 바로가기 목록과 닫기 버튼을 띄웁니다. */
export function QuickMenu() {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (!open) {
    return (
      <FloatingButton ref={trigger} aria-expanded={false} aria-controls={listId} onClick={() => setOpen(true)}>
        <LoungeIcon name="plus" size={18} />퀵 메뉴
      </FloatingButton>
    );
  }

  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => trigger.current?.focus());
  };
  return (
    <>
      <div aria-hidden data-slot="quick-menu-dim" className="fixed inset-0 z-40 bg-accent-foreground/60" onClick={close} />
      <div className="relative z-50 flex flex-col items-end gap-1">
        <nav id={listId} aria-label="퀵 메뉴" className="w-50 rounded-xl border bg-background px-px py-2.25 shadow-[4px_4px_7.5px_rgb(0_0_0/0.05)]">
          <ul>
            {quickMenuItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex h-11 items-center gap-2 px-3 text-base leading-[1.2] font-medium text-foreground outline-none focus-visible:bg-accent"
                >
                  <LoungeIcon name={item.icon} />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <FloatingButton ref={closeButton} variant="surface" size="icon" aria-label="퀵 메뉴 닫기" aria-expanded aria-controls={listId} onClick={close}>
          <LoungeIcon name="x" size={16} />
        </FloatingButton>
      </div>
    </>
  );
}
