"use client";

import type { PointerEvent, ReactNode } from "react";
import { LoungeIcon } from "./icon";
import "./bottom-menu.css";

/** 누른 위치에서 원이 퍼졌다가 사라지는 탭 피드백(Figma: 메뉴 탭 했을 때, Ripple Effect) */
function ripple(event: PointerEvent<HTMLAnchorElement>) {
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const size = 2 * Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y));
  const wave = document.createElement("span");
  wave.className = "lounge-bottom-ripple";
  wave.setAttribute("aria-hidden", "true");
  Object.assign(wave.style, { left: `${x}px`, top: `${y}px`, width: `${size}px`, height: `${size}px` });
  wave.addEventListener("animationend", () => wave.remove());
  target.append(wave);
}

type BottomIcon = "home" | "locations" | "ticket" | "account" | "more";
export function BottomMenu({
  items,
}: {
  items: {
    label: string;
    href: string;
    icon?: ReactNode;
    kind?: BottomIcon;
    current?: boolean;
  }[];
}) {
  return (
    <nav
      aria-label="하단 탐색"
      className="bg-background pb-[env(safe-area-inset-bottom)] shadow-[inset_0_1px_var(--border)]"
    >
      <ul className="flex h-14 items-center">
        {items.map(({ label, href, icon, kind, current }) => (
          <li className="min-w-0 flex-1" key={href}>
            <a
              href={href}
              aria-current={current ? "page" : undefined}
              onPointerDown={ripple}
              className="relative flex h-14 flex-col items-center justify-center gap-0.5 overflow-hidden text-xs leading-normal text-bottom-menu-foreground aria-[current=page]:font-bold aria-[current=page]:text-primary"
            >
              {icon ?? (
                kind ? <LoungeIcon name={current ? `${kind}-active` : kind} /> : <span aria-hidden className="size-6" />
              )}
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
