import type * as React from "react";
import { cn } from "../lib/utils";

export function Label({ className, required, optional, invalid, disabled, children, ...props }: React.ComponentProps<"label"> & {
  /** 필수 표시(빨간 *). */
  required?: boolean;
  /** 선택 표시 "(선택)". Figma Input Label Type=Optional. */
  optional?: boolean | string;
  invalid?: boolean; disabled?: boolean;
}) {
  return <label {...props} data-slot="label" data-disabled={disabled || undefined} data-invalid={invalid || undefined}
    className={cn("flex items-center gap-2 text-sm leading-normal font-medium select-none data-invalid:text-destructive data-disabled:opacity-50 group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50", className)}>
    {children}
    {required && <span aria-hidden className="-ms-1 text-destructive">*</span>}
    {optional && !required && <span className="-ms-1 text-xs leading-normal font-normal text-muted-foreground">{typeof optional === "string" ? optional : "(선택)"}</span>}
  </label>;
}
