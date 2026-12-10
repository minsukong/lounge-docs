import { cn } from "../lib/utils";

const shapes = {
  avatar: "size-10 rounded-full",
  text: "h-4 w-full rounded-md",
  card: "h-[7.8125rem] w-full rounded-md",
};

export function Skeleton({ shape, className, ...props }: React.ComponentProps<"div"> & { shape?: keyof typeof shapes }) {
  return <div data-slot="skeleton" className={cn("rounded-md bg-accent motion-safe:animate-pulse", shape && shapes[shape], className)} {...props} />;
}
