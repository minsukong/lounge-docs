"use client";

import { cn } from "../lib/utils";
import { LoungeIcon } from "./icon";

/** 수량 조절(− 숫자 +). 최소·최대에 닿으면 그쪽 버튼이 꺼집니다. */
export function QuantityStepper({ label, value, min = 1, max = 99, onChange, size = "default", className }: {
  /** 무엇의 수량인지(스크린 리더용) */
  label: string;
  value: number;
  min?: number;
  max?: number;
  onChange?: (value: number) => void;
  /** sm 32px, default 40px */
  size?: "sm" | "default";
  className?: string;
}) {
  const button = cn("grid place-items-center outline-none focus-visible:bg-muted disabled:text-muted-foreground/60", size === "sm" ? "h-[1.875rem] w-7.5" : "size-9.5");
  return (
    <div role="group" aria-label={label} className={cn("inline-flex w-fit items-center divide-x rounded-sm border bg-background", className)}>
      <button type="button" aria-label={label + " 줄이기"} disabled={value <= min} onClick={() => onChange?.(value - 1)} className={button}><LoungeIcon name="minus" size={16} /></button>
      <output aria-live="polite" className={cn("grid place-items-center text-sm font-medium tabular-nums", size === "sm" ? "h-[1.875rem] min-w-6.5" : "h-9.5 min-w-10")}>{value}</output>
      <button type="button" aria-label={label + " 늘리기"} disabled={value >= max} onClick={() => onChange?.(value + 1)} className={button}><LoungeIcon name="plus" size={16} /></button>
    </div>
  );
}
