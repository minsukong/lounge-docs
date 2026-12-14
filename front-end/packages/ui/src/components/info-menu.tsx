import type { ReactNode } from "react";
import { LoungeIcon } from "./icon";

type InfoIcon = "notice" | "partner" | "support" | "guide";
export function InfoMenu({
  items,
}: {
  items: {
    label: string;
    href: string;
    current?: boolean;
    icon?: ReactNode;
    kind?: InfoIcon;
  }[];
}) {
  return (
    <nav aria-label="이용 안내" className="lounge-info-menu">
      <ul className="grid grid-cols-4 gap-3">
        {items.map(({ label, href, current, icon, kind }) => (
          <li key={href}>
            <a
              href={href}
              aria-current={current ? "page" : undefined}
              className="flex min-h-[6.5rem] flex-col items-center gap-2 text-center text-(length:--fluid-info-label) leading-normal font-medium"
            >
              <span
                aria-hidden
                className="grid aspect-square w-full place-items-center rounded-lg bg-muted/50"
              >
                {icon ?? (
                  kind ? <LoungeIcon name={kind} className="size-(--fluid-info-icon)" /> : <span aria-hidden className="size-(--fluid-info-icon)" />
                )}
              </span>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
