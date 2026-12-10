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
  onChange?: (value: string) => void;
};

export function RadioGroup({ label, options, name, value, defaultValue, disabled, invalid, hideLabel, onChange }: RadioGroupProps) {
  const id = useId();
  return (
    <fieldset disabled={disabled} aria-invalid={invalid || undefined} className="min-w-0 space-y-2">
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
