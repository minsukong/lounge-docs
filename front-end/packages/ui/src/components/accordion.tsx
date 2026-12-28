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
  /** section은 화면 폭을 채우는 흰 구역(이용안내 등)입니다. 구역 사이 간격은 바깥 배경이 보입니다. */
  appearance?: "default" | "bordered" | "card" | "section";
  multiple?: boolean;
  defaultValue?: string[];
}) {
  const section = appearance === "section";
  return (
    <Primitive.Root multiple={multiple} defaultValue={defaultValue} className={cn("w-full text-sm leading-normal", appearance === "section" ? "grid gap-2" : "max-w-96", appearance === "bordered" && "overflow-hidden rounded-lg border px-3", appearance === "card" && "rounded-xl border bg-card p-4")}>
      {items.map(({ title, content, disabled }) => (
        <Primitive.Item key={title} value={title} disabled={disabled} className={cn(section ? "bg-background px-(--fluid-gutter)" : "border-b last:border-b-0")}>
          <Primitive.Header>
            <Primitive.Trigger className={cn("group flex w-full items-center gap-2 text-start hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring disabled:opacity-50", section ? "min-h-14 text-base font-bold" : "min-h-10 rounded-lg px-3 py-2.5 text-sm font-medium")}>
              <span className="min-w-0 flex-1 break-words">{title}</span>
              <LoungeIcon name="chevron-down" aria-hidden className={cn("shrink-0 transition-transform duration-200 group-aria-expanded:rotate-180", section ? "size-5" : "size-4")} />
            </Primitive.Trigger>
          </Primitive.Header>
          <Primitive.Panel data-motion="disclosure">
            <div className={section ? "border-t py-5" : "px-3 pb-2.5 text-muted-foreground"}>{content}</div>
          </Primitive.Panel>
        </Primitive.Item>
      ))}
    </Primitive.Root>
  );
}
