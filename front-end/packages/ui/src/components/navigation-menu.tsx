"use client";

import { NavigationMenu as Primitive } from "@base-ui/react/navigation-menu";
import { LoungeIcon } from "./icon";
import { cn } from "../lib/utils";
import { ScrollAreaHorizontal } from "./scroll-area";

type Destination = { label: string; href: string; current?: boolean };
type NavigationItem = Destination | { label: string; children: Destination[] };

const linkStyle = "flex min-h-12 items-center whitespace-nowrap border-b-[0.1875rem] border-transparent px-4 pt-0.75 text-base leading-normal text-muted-foreground transition-colors focus-visible:rounded-sm focus-visible:outline-3 focus-visible:outline-(--focus-ring-color) focus-visible:-outline-offset-3";
function Link({ item }: { item: Destination }) {
  return (
    <Primitive.Link
      href={item.href}
      aria-current={item.current ? "page" : undefined}
      className={cn(linkStyle, item.current && "border-primary font-bold text-primary")}
    >
      {item.label}
    </Primitive.Link>
  );
}

export function NavigationMenu({ items, defaultOpen }: { items: NavigationItem[]; defaultOpen?: string }) {
  return (
    <Primitive.Root aria-label="주요 탐색" defaultValue={defaultOpen} className="max-w-full bg-background">
      <ScrollAreaHorizontal role={undefined} tabIndex={-1} className="border-b">
      <Primitive.List className="flex w-max min-w-full items-center">
        {items.map((item) => (
          <Primitive.Item key={"href" in item ? item.href : item.label} value={item.label}>
            {"children" in item ? (
              <>
                <Primitive.Trigger className={cn(linkStyle, "group gap-1")}>
                  {item.label}
                  <LoungeIcon name="chevron-down" aria-hidden className="size-4 transition-transform group-aria-expanded:rotate-180" />
                </Primitive.Trigger>
                <Primitive.Content className="grid">
                  {item.children.map((child) => <Link key={child.href} item={child} />)}
                </Primitive.Content>
              </>
            ) : <Link item={item} />}
          </Primitive.Item>
        ))}
      </Primitive.List>
      </ScrollAreaHorizontal>
      <Primitive.Portal>
        <Primitive.Positioner sideOffset={4} align="start" className="z-50">
          <Primitive.Popup className="tlds-popup w-[24.5rem] max-w-[calc(100vw-2rem)] !block !p-1">
            <Primitive.Viewport />
          </Primitive.Popup>
        </Primitive.Positioner>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
