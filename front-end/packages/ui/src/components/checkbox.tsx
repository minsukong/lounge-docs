"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { cn } from "../lib/utils"

import { LoungeIcon } from "./icon";

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative flex size-(--checkbox-size) shrink-0 items-center justify-center rounded-sm border border-border bg-background transition-colors outline-none group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-border after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) disabled:cursor-not-allowed disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-(length:--focus-ring-width) aria-invalid:ring-destructive-subtle aria-invalid:focus-visible:ring-destructive-subtle data-checked:border-transparent data-checked:bg-primary data-checked:text-primary-foreground data-checked:focus-visible:border-ring aria-invalid:data-checked:border-transparent aria-invalid:disabled:data-checked:bg-destructive-subtle aria-invalid:disabled:data-checked:opacity-100 aria-invalid:disabled:data-checked:ring-0",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none [&>svg]:size-(--checkbox-icon-size)"
      >
        <LoungeIcon name="check" aria-hidden="true" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
