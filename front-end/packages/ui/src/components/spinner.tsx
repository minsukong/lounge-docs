import { LoungeIcon } from "./icon";
import { cn } from "../lib/utils";

const sizes = { xs: "size-3", sm: "size-4", default: "size-5", lg: "size-6" };

export function Spinner({ label = "불러오는 중", size = "default" }: { label?: string; size?: keyof typeof sizes }) {
  return (
    <span role="status" className="inline-flex items-center">
      <LoungeIcon name="loader-circle" aria-hidden className={cn("motion-safe:animate-spin", sizes[size])} />
      <span className="sr-only">{label}</span>
    </span>
  );
}
