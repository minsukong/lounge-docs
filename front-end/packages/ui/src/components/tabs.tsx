"use client";

import { Tabs as Primitive } from "@base-ui/react/tabs";
import { cn } from "../lib/utils";

type TabsProps = {
  label: string;
  items: { label: string; content?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean }[];
  variant?: "underline" | "default";
  orientation?: "horizontal" | "vertical";
};

export function Tabs({ label, items, variant = "underline", orientation = "horizontal" }: TabsProps) {
  const vertical = orientation === "vertical";
  return (
    <Primitive.Root defaultValue={items.find(item => !item.disabled)?.label} orientation={orientation} className={vertical ? "flex gap-7" : "grid gap-7"}>
      <Primitive.List aria-label={label} className={cn("relative flex w-fit max-w-full items-start gap-1", vertical && "flex-col")}>
        {items.map(item => (
          <Primitive.Tab key={item.label} value={item.label} disabled={item.disabled}
            className={cn("inline-flex h-10 items-center justify-center gap-1.5 rounded-md px-2.5 text-sm font-medium text-muted-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring data-active:text-foreground disabled:opacity-50", variant === "default" && "data-active:bg-muted")}>
            {item.icon}{item.label}
          </Primitive.Tab>
        ))}
        {variant === "underline" && (
          <Primitive.Indicator className={cn("pointer-events-none absolute bg-foreground", vertical
            ? "top-0 left-0 h-(--active-tab-height) w-px motion-safe:transition-[transform,height]"
            : "bottom-0 left-0 h-px w-(--active-tab-width) motion-safe:transition-[transform,width]")}
            style={{ transform: vertical ? "translateY(var(--active-tab-top))" : "translateX(var(--active-tab-left))" }} />
        )}
      </Primitive.List>
      {items.map(item => <Primitive.Panel key={item.label} value={item.label} className="min-w-0 text-sm empty:hidden">{item.content}</Primitive.Panel>)}
    </Primitive.Root>
  );
}
