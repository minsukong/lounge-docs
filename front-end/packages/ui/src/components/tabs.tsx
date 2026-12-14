"use client";

import { Tabs as Primitive } from "@base-ui/react/tabs";
import { cn } from "../lib/utils";

type TabsProps = {
  label: string;
  items: { label: string; value?: string; content?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean }[];
  variant?: "underline" | "default";
  orientation?: "horizontal" | "vertical";
  /** 제어형으로 쓸 때 선택된 탭 값(item.value, 없으면 label). */
  value?: string;
  onValueChange?: (value: string) => void;
  /** 가로 탭이 목록 폭을 같은 비율로 나눠 채운다(예: 로그인 내국인/외국인). */
  fill?: boolean;
  className?: string;
  panelClassName?: string;
};

const itemValue = (item: TabsProps["items"][number]) => item.value ?? item.label;

export function Tabs({ label, items, variant = "underline", orientation = "horizontal", value, onValueChange, fill = false, className, panelClassName }: TabsProps) {
  const vertical = orientation === "vertical";
  const firstEnabled = items.find(item => !item.disabled);
  return (
    <Primitive.Root
      {...(value === undefined ? { defaultValue: firstEnabled && itemValue(firstEnabled) } : { value })}
      onValueChange={onValueChange ? (next) => onValueChange(String(next)) : undefined}
      orientation={orientation}
      className={cn(vertical ? "flex gap-7" : "grid gap-7", className)}
    >
      <Primitive.List aria-label={label} className={cn("relative flex max-w-full items-start gap-1", fill && !vertical ? "w-full" : "w-fit", vertical && "flex-col")}>
        {items.map(item => (
          <Primitive.Tab key={itemValue(item)} value={itemValue(item)} disabled={item.disabled}
            className={cn("inline-flex h-10 items-center justify-center gap-1.5 rounded-md px-2.5 text-sm font-medium text-muted-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring data-active:text-foreground disabled:opacity-50", fill && !vertical && "min-w-0 flex-1", variant === "default" && "data-active:bg-muted")}>
            {item.icon}{item.label}
          </Primitive.Tab>
        ))}
        {variant === "underline" && (
          <Primitive.Indicator className={cn("pointer-events-none absolute bg-foreground", vertical
            ? "top-0 left-0 h-(--active-tab-height) w-px duration-(--motion-duration-base) ease-(--motion-easing-standard) motion-safe:transition-[transform,height]"
            : "bottom-0 left-0 h-px w-(--active-tab-width) duration-(--motion-duration-base) ease-(--motion-easing-standard) motion-safe:transition-[transform,width]")}
            style={{ transform: vertical ? "translateY(var(--active-tab-top))" : "translateX(var(--active-tab-left))" }} />
        )}
      </Primitive.List>
      {items.map(item => <Primitive.Panel key={itemValue(item)} value={itemValue(item)} className={cn("min-w-0 text-sm empty:hidden motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-(--motion-duration-fast)", panelClassName)}>{item.content}</Primitive.Panel>)}
    </Primitive.Root>
  );
}
