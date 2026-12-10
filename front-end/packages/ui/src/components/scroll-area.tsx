import { cn } from "../lib/utils";
import "./scroll-area.css";

export function ScrollArea({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div role="region" tabIndex={0} className={cn(
      "lounge-scroll-area max-h-64 overflow-auto overscroll-contain rounded-md border bg-background p-4 focus-visible:outline-2 focus-visible:outline-ring",
      className
    )} {...props} />
  );
}
