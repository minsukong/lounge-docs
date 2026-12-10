import type * as React from "react";
import { cn } from "../lib/utils";

export function Label({ className, required, invalid, disabled, children, ...props }: React.ComponentProps<"label"> & {
  required?: boolean; invalid?: boolean; disabled?: boolean;
}) {
  return <label {...props} data-slot="label" data-disabled={disabled || undefined} data-invalid={invalid || undefined}
    className={cn("flex items-center gap-2 text-sm leading-normal font-medium select-none data-invalid:text-destructive data-disabled:opacity-50 group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50", className)}>
    {children}{required && <span aria-hidden className="text-destructive">*</span>}
  </label>;
}
