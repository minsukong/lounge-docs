"use client";

import { cn } from "../lib/utils";
import { PreviewCard as Primitive } from "@base-ui/react/preview-card";

export function HoverCard({ href, label, children, side = "top", defaultOpen, triggerClassName, popupClassName }: {
  href: string; label: string; children: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left"; defaultOpen?: boolean; triggerClassName?: string; popupClassName?: string;
}) {
  return <Primitive.Root defaultOpen={defaultOpen}>
    <Primitive.Trigger href={href} className={cn("inline-flex h-9 items-center justify-center rounded-sm px-2.5 text-sm font-medium hover:bg-accent focus-visible:ring-2", triggerClassName)}>{label}</Primitive.Trigger>
    <Primitive.Portal>
      <Primitive.Positioner side={side} sideOffset={4} className="z-50">
        <Primitive.Popup className={cn("tlds-popup w-[17rem] max-w-[calc(100vw-2rem)] !gap-1 !px-4 !py-3 text-sm", popupClassName)}>{children}</Primitive.Popup>
      </Primitive.Positioner>
    </Primitive.Portal>
  </Primitive.Root>;
}
