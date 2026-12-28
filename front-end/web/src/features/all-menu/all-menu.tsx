"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { LoungeIcon } from "@lounge/ui/icon";
import { cn } from "@lounge/ui/utils";
import { useRegisterAppLayer } from "../../components/layout/app-layer";
import { allMenuCategories, allMenuSns } from "./all-menu.data";

/**
 * 전체 메뉴 본문: 왼쪽 상위 메뉴를 고르면 오른쪽에 하위 메뉴를 보여 줍니다.
 * 화면에 있는 동안 앱 공통 상태에 전체 메뉴가 열렸다고 알려, 화면 틀이 플로팅 버튼을 숨깁니다.
 */
export function AllMenu() {
  useRegisterAppLayer("all-menu");
  const [selected, setSelected] = useState(0);
  const baseId = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const category = allMenuCategories[selected];

  const moveFocus = (event: KeyboardEvent<HTMLButtonElement>) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (selected + step + allMenuCategories.length) % allMenuCategories.length;
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <nav aria-label="전체 메뉴" className="flex h-full min-h-0 border-t border-secondary bg-background">
      <div className="flex w-[10.375rem] shrink-0 flex-col overflow-y-auto bg-sidebar">
        <div role="tablist" aria-label="전체 메뉴 분류" aria-orientation="vertical">
          {allMenuCategories.map((item, index) => {
            const active = index === selected;
            return (
              <button
                key={item.label}
                ref={(node) => { tabs.current[index] = node; }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${index}`}
                aria-selected={active}
                aria-controls={`${baseId}-panel`}
                tabIndex={active ? 0 : -1}
                onClick={() => setSelected(index)}
                onKeyDown={moveFocus}
                className={cn(
                  "flex h-12 w-full items-center px-5 text-left text-sm leading-normal text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                  active && "bg-background font-bold",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <ul aria-label="SNS" className="mt-auto flex items-end justify-center gap-2 py-8">
          {allMenuSns.map((sns) => (
            <li key={sns.href}>
              <a href={sns.href} aria-label={sns.label} className="block rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <LoungeIcon name={sns.icon} size={30} />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${selected}`}
        className="min-w-0 flex-1 overflow-y-auto px-3 py-2"
      >
        <ul>
          {category.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="flex h-12 items-center gap-1.5 rounded-sm px-2 py-1 text-sm leading-normal text-foreground outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="min-w-0 flex-1 truncate">{link.label}</span>
                <LoungeIcon name="chevron-right" size={16} className="text-muted-foreground" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
