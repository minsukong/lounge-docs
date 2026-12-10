import type * as React from "react";
import { cn } from "../lib/utils";
import { LoungeIcon } from "./icon";

export function Marker({ className, variant = "default", children, ...props }: React.ComponentProps<"mark"> & {
  variant?: "default" | "separator" | "border" | "status";
}) {
  return <mark className={cn("items-center gap-2 bg-transparent text-sm leading-normal text-muted-foreground",
    variant === "separator" ? "flex w-full before:flex-1 before:border-t after:flex-1 after:border-t" : "inline-flex",
    variant === "border" && "w-full border-b pb-2", className)} {...props}>
    {variant === "status" && <LoungeIcon name="loader-circle" aria-hidden className="size-4 motion-safe:animate-spin" />}
    {children}
  </mark>;
}
