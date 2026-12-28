import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "../lib/utils"

function Input({ className, type, controlSize = "default", round = false, ...props }: React.ComponentProps<"input"> & { controlSize?: "xs" | "small" | "default" | "large"; round?: boolean }) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-[var(--input-height-default)] w-full min-w-0 rounded-sm border border-border bg-background px-(--input-padding-inline) py-(--input-padding-block) text-(length:--input-font-size) leading-(--input-line-height) font-normal text-foreground transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground data-filled:not-aria-invalid:not-read-only:border-ring read-only:border-border read-only:bg-muted focus:border-ring focus:ring-(length:--focus-ring-width) focus:ring-(--focus-ring-color) disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-border disabled:bg-muted disabled:opacity-(--input-disabled-opacity) aria-invalid:border-destructive aria-invalid:focus:border-destructive aria-invalid:focus:ring-destructive-subtle",
        controlSize === "large" && "h-12", controlSize === "small" && "h-9", controlSize === "xs" && "h-8", round && "rounded-full", className
      )}
      {...props}
    />
  )
}

export { Input }
