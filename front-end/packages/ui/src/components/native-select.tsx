import type * as React from "react";
import { LoungeIcon } from "./icon";
import { cn } from "../lib/utils";

export function NativeSelect({ className, controlSize = "default", children, ...props }: React.ComponentProps<"select"> & {
  controlSize?: "small" | "default" | "large";
}) {
  const list = props.multiple || (props.size ?? 1) > 1;
  return <span className="relative inline-flex max-w-full">
    <select {...props} className={cn("w-full rounded-sm border border-border bg-background px-2.5 text-sm text-foreground outline-none transition-colors focus:border-ring focus:ring-(length:--focus-ring-width) focus:ring-(--focus-ring-color) disabled:bg-muted disabled:opacity-50 aria-invalid:border-destructive",
      !list && "appearance-none pr-8", !list && (controlSize === "small" ? "h-8" : controlSize === "large" ? "h-12" : "h-10"), className)}>{children}</select>
    {!list && <LoungeIcon name="chevron-down" aria-hidden className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />}
  </span>;
}
