import type * as React from "react";
import { cn } from "../lib/utils";

export function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return <kbd className={cn("inline-flex h-5 min-w-5 items-center justify-center rounded-sm bg-muted px-1 align-middle font-sans text-sm leading-none text-muted-foreground", className)} {...props} />;
}
