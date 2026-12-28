"use client";

import { useId } from "react";
import { cn } from "../lib/utils";

type Option = string | { value: string; label: string; description?: string; disabled?: boolean };
type RadioGroupProps = {
  label: string;
  options: Option[];
  name?: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  invalid?: boolean;
  hideLabel?: boolean;
  /** horizontal은 한 줄에 나란히 두고, 좁으면 줄을 바꿉니다. */
  orientation?: "vertical" | "horizontal";
  onChange?: (value: string) => void;
};

export function RadioGroup({ label, options, name, value, defaultValue, disabled, invalid, hideLabel, orientation = "vertical", onChange }: RadioGroupProps) {
  const id = useId();
  return (
    <fieldset disabled={disabled} aria-invalid={invalid || undefined} className={cn("min-w-0", orientation === "horizontal" ? "flex flex-wrap gap-x-5 gap-y-2" : "space-y-2")}>
      <legend className={cn("mb-2 text-sm font-medium", hideLabel && "sr-only")}>{label}</legend>
      {options.map((option, i) => {
        const item = typeof option === "string" ? { label: option, value: option } : option;
        const descriptionId = id + "-" + i + "-description";
        return (
          <label key={item.value} className="grid cursor-pointer grid-cols-[1rem_minmax(0,1fr)] items-start gap-x-2 gap-y-0.5 text-sm leading-normal has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50">
            <input
              type="radio" name={name ?? id} value={item.value} disabled={disabled || item.disabled}
              checked={value === undefined ? undefined : value === item.value}
              defaultChecked={value === undefined ? defaultValue === item.value : undefined}
              data-invalid={invalid || undefined} aria-describedby={item.description ? descriptionId : undefined}
              onChange={() => onChange?.(item.value)}
              className="mt-0.5 size-4 appearance-none rounded-full border border-input bg-background checked:border-(length:--radio-checked-border-width) checked:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[invalid=true]:border-destructive"
            />
            <span className="font-medium">{item.label}</span>
            {item.description && <span id={descriptionId} className="col-start-2 text-muted-foreground">{item.description}</span>}
          </label>
        );
      })}
    </fieldset>
  );
}

/**
 * 카드 모양 단일 선택(카드 플레이트, 결제수단 등). 고르면 테두리가 브랜드색 2px로 바뀝니다.
 * showControl을 켜면 왼쪽에 동그란 라디오도 보여 줍니다.
 */
export function RadioCardGroup({ label, options, value, onChange, showControl = false, className, cardClassName }: {
  label: string;
  options: { value: string; content: React.ReactNode; disabled?: boolean }[];
  value?: string;
  onChange?: (value: string) => void;
  showControl?: boolean;
  className?: string;
  cardClassName?: string;
}) {
  const id = useId();
  return (
    <fieldset className="min-w-0">
      <legend className="sr-only">{label}</legend>
      <div className={cn("grid gap-2", className)}>
        {options.map((option) => (
          <label key={option.value} data-checked={option.value === value || undefined} className={cn(
            "relative flex min-w-0 cursor-pointer items-center gap-3 rounded-md border bg-card p-5 transition-colors focus-within:ring-(length:--focus-ring-width) focus-within:ring-(--focus-ring-color) data-checked:border-primary data-checked:shadow-[inset_0_0_0_1px_var(--primary)]",
            option.disabled && "cursor-not-allowed opacity-50", cardClassName,
          )}>
            <input type="radio" name={id} value={option.value} checked={option.value === value} disabled={option.disabled} onChange={() => onChange?.(option.value)}
              className={showControl ? "size-4 shrink-0 appearance-none rounded-full border border-input bg-background outline-none checked:border-(length:--radio-checked-border-width) checked:border-primary" : "sr-only"} />
            <span className="block min-w-0 flex-1">{option.content}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
