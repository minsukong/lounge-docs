"use client";

import { cn } from "../lib/utils";
import { LoungeIcon } from "./icon";
import { Accordion as Primitive } from "@base-ui/react/accordion";

export function Accordion({
  items,
  multiple = false,
  defaultValue,
  appearance = "default",
}: {
  items: { title: string; content: React.ReactNode; disabled?: boolean }[];
  appearance?: "default" | "bordered" | "card";
  multiple?: boolean;
  defaultValue?: string[];
}) {
  return (
    <Primitive.Root multiple={multiple} defaultValue={defaultValue} className={cn("w-full max-w-96 text-sm leading-normal", appearance === "bordered" && "overflow-hidden rounded-lg border px-3", appearance === "card" && "rounded-xl border bg-card p-4")}>
      {items.map(({ title, content, disabled }) => (
        <Primitive.Item key={title} value={title} disabled={disabled} className="border-b last:border-b-0">
          <Primitive.Header>
            <Primitive.Trigger className="group flex min-h-10 w-full items-center gap-2 rounded-lg px-3 py-2.5 text-start text-sm font-medium hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring disabled:opacity-50">
              <span className="min-w-0 flex-1 break-words">{title}</span>
              <LoungeIcon name="chevron-down" aria-hidden className="size-4 shrink-0 transition-transform duration-200 group-aria-expanded:rotate-180" />
            </Primitive.Trigger>
          </Primitive.Header>
          <Primitive.Panel data-motion="disclosure">
            <div className="px-3 pb-2.5 text-muted-foreground">{content}</div>
          </Primitive.Panel>
        </Primitive.Item>
      ))}
    </Primitive.Root>
  );
}
