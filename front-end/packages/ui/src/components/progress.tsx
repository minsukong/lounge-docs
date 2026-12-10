import { cn } from "../lib/utils";
import "./progress.css";

export function Progress({ className, ...props }: React.ComponentProps<"progress">) {
  return <progress className={cn("lounge-progress", className)} {...props} />;
}
