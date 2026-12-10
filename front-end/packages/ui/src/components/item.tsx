import type * as React from "react";
import { cn } from "../lib/utils";

export function Item({ className, variant = "outline", size = "default", ...props }: React.ComponentProps<"article"> & {
  variant?: "default" | "outline" | "muted";
  size?: "default" | "sm" | "xs";
}) {
  return <article className={cn("flex w-full items-start gap-2.5 rounded-lg border border-transparent text-sm",
    { default: "px-3 py-2.5", sm: "px-2.5 py-2", xs: "px-2 py-1.5" }[size], variant === "outline" && "border-border", variant === "muted" && "bg-muted", className)} {...props} />;
}

export function ItemContent({ title, children }: { title: React.ReactNode; children?: React.ReactNode }) {
  return <div className="grid min-w-0 flex-1 gap-1"><h3 className="font-medium">{title}</h3>{children && <div className="text-sm text-muted-foreground">{children}</div>}</div>;
}
