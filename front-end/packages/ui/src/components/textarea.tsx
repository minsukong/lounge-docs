import * as React from "react"
import { cn } from "../lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex resize-y min-h-(--textarea-min-height) w-full rounded-lg border border-border bg-background px-2.5 py-2 text-(length:--textarea-font-size) leading-(--textarea-line-height) font-normal text-foreground transition-colors outline-none placeholder:text-muted-foreground focus:border-ring focus:ring-(length:--focus-ring-width) focus:ring-(--focus-ring-color) disabled:cursor-not-allowed disabled:bg-(--textarea-disabled-background) disabled:opacity-(--textarea-disabled-opacity) aria-invalid:border-destructive aria-invalid:ring-(length:--focus-ring-width) aria-invalid:ring-destructive-subtle aria-invalid:focus:border-destructive aria-invalid:focus:ring-destructive-subtle",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
