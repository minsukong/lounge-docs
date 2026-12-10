import { cn } from "../lib/utils";

export function Separator({ orientation = "horizontal", className, ...props }: React.ComponentProps<"hr"> & { orientation?: "horizontal" | "vertical" }) {
  return <hr {...props} aria-orientation={orientation} className={cn("shrink-0 border-0 bg-border", orientation === "vertical" ? "h-5 w-px self-center" : "h-px w-full", className)} />;
}
