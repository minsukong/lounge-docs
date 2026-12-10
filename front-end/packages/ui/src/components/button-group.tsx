import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

export function ButtonGroup({ orientation = "horizontal", className, ...props }: ComponentProps<"div"> & { orientation?: "horizontal" | "vertical" }) {
  return (
    <div role="group" data-orientation={orientation} className={cn(
      "isolate inline-flex items-stretch align-middle [&>button:focus-visible]:relative [&>button:focus-visible]:z-10",
      "[&>[data-size=icon-xs]]:size-8 [&>[data-size=icon-sm]]:size-9 [&>[data-size=icon]]:size-10 [&>[data-size=icon-lg]]:size-12",
      orientation === "vertical"
        ? "flex-col [&>:not(:first-child)]:-mt-px [&>:not(:first-child)]:rounded-t-none [&>:not(:last-child)]:rounded-b-none"
        : "[&>:not(:first-child)]:-ms-px [&>:not(:first-child)]:rounded-s-none [&>:not(:last-child)]:rounded-e-none",
      className,
    )} {...props} />
  );
}
