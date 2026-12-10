import type { ReactNode } from "react";
import { LoungeIcon } from "./icon";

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
              className="flex flex-col items-center gap-0.5 text-xs leading-normal text-muted-foreground aria-[current=page]:font-bold aria-[current=page]:text-primary"
            >
              {icon ?? (
                kind ? <LoungeIcon name={kind} /> : <span aria-hidden className="size-6" />
              )}
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
