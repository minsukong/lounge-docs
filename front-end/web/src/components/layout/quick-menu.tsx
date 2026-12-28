"use client";

import { useRef, useState } from "react";
import { Dialog, DialogClose, DialogOverlay, DialogPopup, DialogPortal, DialogTrigger } from "@lounge/ui/dialog";
import { FloatingButton } from "@lounge/ui/floating-button";
import { LoungeIcon } from "@lounge/ui/icon";
import { quickMenuItems } from "./quick-menu.data";

/**
 * 메인 화면 하단의 퀵 메뉴: 버튼을 누르면 딤 위에 바로가기 목록과 닫기 버튼을 띄웁니다.
 * 딤이 깔리는 동안은 모달과 같아서 포커스가 메뉴 안에 머물고 뒤 화면은 멈춥니다. 딤을 누르거나 Esc로도 닫습니다.
 * 목록이 버튼 자리에 그대로 나오도록 body가 아니라 이 자리(container)에 그립니다.
 */
export function QuickMenu() {
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger ref={trigger} render={<FloatingButton className={open ? "hidden" : undefined} />}>
        <LoungeIcon name="plus" size={18} />퀵 메뉴
      </DialogTrigger>
      <div ref={container} className={open ? undefined : "hidden"}>
        <DialogPortal container={container}>
          <DialogOverlay data-slot="quick-menu-dim" motion="none" className="z-40 bg-accent-foreground/60 supports-backdrop-filter:backdrop-blur-none" />
          <DialogPopup aria-label="퀵 메뉴" initialFocus={closeButton} finalFocus={trigger} className="relative z-50 flex flex-col items-end gap-1 outline-none">
            <nav aria-label="퀵 메뉴" className="w-50 rounded-xl border bg-background px-px py-2.25 shadow-[4px_4px_7.5px_rgb(0_0_0/0.05)]">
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
            <DialogClose ref={closeButton} aria-label="퀵 메뉴 닫기" render={<FloatingButton variant="surface" size="icon" />}>
              <LoungeIcon name="x" size={16} />
            </DialogClose>
          </DialogPopup>
        </DialogPortal>
      </div>
    </Dialog>
  );
}
