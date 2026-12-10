"use client";

import { LoungeIcon } from "./icon";
import { useState } from "react";
import { cn } from "../lib/utils";

type Link = { label: string; href: string; current?: boolean };
type Item = Link & { icon: React.ReactNode; group?: string; children?: Link[]; /** 축약 상태에서 숨길 항목 */ hideWhenCollapsed?: boolean };
type Identity = { title: string; detail?: string; image: React.ReactNode };

function MenuItem({ item, expanded }: { item: Item; expanded: boolean }) {
  const [open, setOpen] = useState(Boolean(item.children?.some(link => link.current)));
  const control = "flex h-8 w-full items-center gap-2 overflow-hidden whitespace-nowrap rounded-md px-2 text-start text-sm hover:bg-accent focus-visible:ring-2 [&_svg]:size-4 [&_svg]:shrink-0";
  const content = <>{item.icon}{expanded && <span className="truncate">{item.label}</span>}</>;
  if (!item.children?.length || !expanded) {
    return <a className={control} aria-label={item.label} aria-current={item.current ? "page" : undefined} href={item.href}>{content}</a>;
  }
  return <div>
    <button type="button" className={control} aria-expanded={open} onClick={() => setOpen(!open)}>
      {content}{open ? <LoungeIcon name="chevron-down" aria-hidden className="ms-auto" /> : <LoungeIcon name="chevron-right" aria-hidden className="ms-auto" />}
    </button>
    {open && <ul className="ms-4 border-s ps-2">{item.children.map(link =>
      <li key={link.href}><a href={link.href} aria-current={link.current ? "page" : undefined} className="flex h-7 items-center rounded-md px-2 text-sm hover:bg-accent focus-visible:ring-2">{link.label}</a></li>
    )}</ul>}
  </div>;
}

export function Sidebar({ items, organization, profile, defaultExpanded = true }: {
  items: Item[];
  organization?: Identity;
  profile?: Identity;
  defaultExpanded?: boolean;
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const groups = new Map<string, Item[]>();
  for (const item of items) {
    const name = item.group ?? "";
    const members = groups.get(name);
    if (!expanded && item.hideWhenCollapsed) continue;
    if (members) members.push(item);
    else groups.set(name, [item]);
  }
  function identity(person: Identity) {
    return <>
      <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg">{person.image}</span>
      {expanded && <span className="min-w-0 flex-1 text-start leading-tight"><strong className="block truncate text-sm font-medium">{person.title}</strong><span className="block truncate text-xs">{person.detail}</span></span>}
    </>;
  }
  return (
    <nav aria-label="보조 탐색" data-expanded={expanded} className="flex h-full w-12 max-w-full flex-col overflow-hidden rounded-lg border bg-muted/50 motion-safe:transition-[width] motion-safe:duration-200 data-[expanded=true]:w-[15.9375rem]">
      <div className={cn("p-2", organization && expanded && "px-4 py-[1.125rem]")}>
        <button type="button" aria-label={expanded ? "접기" : "펼치기"} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}
          className="flex h-8 w-full items-center gap-2 rounded-md hover:bg-accent focus-visible:ring-2">
          {organization ? <>{identity(organization)}{expanded && <LoungeIcon name="chevrons-up-down" aria-hidden className="ms-auto size-4" />}</> : expanded ? <LoungeIcon name="panel-left-close" aria-hidden className="mx-2 size-4" /> : <LoungeIcon name="panel-left-open" aria-hidden className="mx-2 size-4" />}
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
        {[...groups].map(([group, members]) => (
          <div key={group} className="p-2">{expanded && group && <div className="flex h-8 items-center px-2 text-xs font-medium">{group}</div>}
            <ul className="grid gap-1">{members.map(item => <li key={item.href}><MenuItem item={item} expanded={expanded} /></li>)}</ul>
          </div>
        ))}
      </div>
      {profile && <div className={cn("flex items-center gap-2 p-2", expanded && "px-4 py-[1.125rem]")}>{identity(profile)}{expanded && <LoungeIcon name="chevrons-up-down" aria-hidden className="ms-auto size-4" />}</div>}
    </nav>
  );
}
