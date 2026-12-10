import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

export function Bubble({
  tone = "secondary",
  className,
  ...props
}: ComponentProps<"p"> & { tone?: "secondary" | "primary" }) {
  return (
    <p
      {...props}
      className={cn(
        "w-fit max-w-full rounded-3xl px-3 py-2.5 text-sm leading-normal whitespace-pre-line break-words",
        tone === "primary"
          ? "bg-primary text-primary-foreground"
          : "bg-secondary text-secondary-foreground",
        className,
      )}
    />
  );
}
