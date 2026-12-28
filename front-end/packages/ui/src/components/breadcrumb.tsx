"use client";

import { Fragment, type ReactNode } from "react";
import { BackgroundHold } from "../lib/layer-state";
import { LoungeIcon } from "./icon";
import { Menu } from "@base-ui/react/menu";

type Crumb = { label: string; href: string; current?: boolean };
type BreadcrumbProps = {
  items: Crumb[];
  separator?: "chevron" | "dot";
  collapse?: boolean;
  renderLink?: (item: Crumb) => ReactNode;
};

function CrumbLink({ item }: { item: Crumb }) {
  return (
    <a className="rounded-sm transition-colors hover:text-foreground aria-[current=page]:text-foreground"
      href={item.href} aria-current={item.current ? "page" : undefined}>{item.label}</a>
  );
}

export function Breadcrumb({ items, separator = "chevron", collapse, renderLink }: BreadcrumbProps) {
  const folded = collapse && items.length > 3 ? items.slice(1, -2) : [];
  const result = folded.length ? [items[0], null, ...items.slice(-2)] : items;
  return (
    <nav aria-label="현재 경로">
      <ol className="flex flex-wrap items-center gap-2 text-sm leading-normal text-muted-foreground">
        {result.map((item, index) => (
          <Fragment key={item?.href ?? "collapsed"}>
            {index > 0 && <li aria-hidden>{separator === "dot" ? "·" : <LoungeIcon name="chevron-right" size={14} />}</li>}
            <li>{item ? (renderLink?.(item) ?? <CrumbLink item={item} />) : (
              <Menu.Root>
                <Menu.Trigger aria-label="생략된 경로" className="grid size-[1.3125rem] place-items-center rounded-sm hover:bg-muted"><LoungeIcon name="ellipsis" size={14} aria-hidden /></Menu.Trigger>
                <Menu.Portal><BackgroundHold /><Menu.Positioner align="start" sideOffset={4} className="z-50"><Menu.Popup className="tlds-popup">
                  {folded.map(crumb => <Menu.LinkItem key={crumb.href} href={crumb.href} className="tlds-option">{crumb.label}</Menu.LinkItem>)}
                </Menu.Popup></Menu.Positioner></Menu.Portal>
              </Menu.Root>
            )}</li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
