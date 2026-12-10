"use client";

import { Fragment } from "react";
import { OTPField as Primitive } from "@base-ui/react/otp-field";
import { cn } from "../lib/utils";

export function InputOTP({ label, length = 6, groupSize = 2, onChange, disabled, invalid, value, defaultValue, validationType, name, required, mask = false }: {
  label: string;
  length?: number;
  validationType?: Primitive.Root.Props["validationType"];
  name?: string;
  required?: boolean;
  groupSize?: number;
  onChange?: (value: string) => void;
  disabled?: boolean;
  invalid?: boolean;
  value?: string;
  defaultValue?: string;
  /** PIN Slot: 칸을 떼어 놓고 입력한 숫자를 점으로 가립니다. */
  mask?: boolean;
}) {
  const group = groupSize > 0 ? groupSize : length;
  if (mask) return (
    <Primitive.Root name={name} required={required} validationType={validationType ?? "numeric"} length={length} aria-label={label} className="inline-flex max-w-full items-center gap-2" disabled={disabled} value={value} defaultValue={defaultValue} onValueChange={onChange}>
      {Array.from({ length }, (_, i) => (
        <Primitive.Input key={i} aria-label={label + " " + (i + 1)} aria-invalid={invalid || undefined} placeholder=" "
          className="size-9 min-w-0 rounded-sm border border-border bg-background text-center text-transparent caret-transparent outline-none transition-colors selection:bg-transparent focus:border-ring disabled:bg-muted disabled:opacity-50 not-placeholder-shown:bg-[radial-gradient(circle,var(--primary)_0.25rem,transparent_0.28rem)] aria-invalid:border-destructive aria-invalid:not-placeholder-shown:bg-[radial-gradient(circle,var(--destructive)_0.25rem,transparent_0.28rem)]" />
      ))}
    </Primitive.Root>
  );
  return (
    <Primitive.Root name={name} required={required} validationType={validationType} length={length} aria-label={label} className="inline-flex max-w-full items-center" disabled={disabled} value={value} defaultValue={defaultValue} onValueChange={onChange}>
      {Array.from({ length }, (_, i) => (
        <Fragment key={i}>
          {i > 0 && i % group === 0 && <span aria-hidden className="mx-2 w-6 shrink border-t" />}
          <Primitive.Input aria-label={label + " " + (i + 1)} aria-invalid={invalid || undefined}
            className={cn("size-9 min-w-0 border-y border-r bg-background text-center text-base outline-none transition-colors focus:z-10 focus:border-ring focus:ring-(length:--focus-ring-width) focus:ring-(--focus-ring-color) disabled:bg-muted disabled:opacity-50 aria-invalid:border-destructive",
              i % group === 0 && "rounded-l-lg border-l", (i % group === group - 1 || i === length - 1) && "rounded-r-lg")} />
        </Fragment>
      ))}
    </Primitive.Root>
  );
}
