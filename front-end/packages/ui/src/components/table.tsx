import { cn } from "../lib/utils";

export function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div className="w-full overflow-x-auto">
      <table {...props} className={cn(
        "w-full caption-bottom border-collapse text-sm leading-normal",
        "[&_th]:h-10 [&_th]:px-2 [&_th]:text-start [&_th]:font-medium [&_td]:px-2 [&_td]:py-2",
        "[&_thead_tr]:border-b [&_tbody_tr]:border-b [&_tbody_tr]:transition-colors [&_tbody_tr:hover]:bg-muted",
        "[&_tfoot]:border-t [&_tfoot]:bg-muted [&_tfoot]:font-medium [&_caption]:mt-4 [&_caption]:text-muted-foreground",
        className
      )} />
    </div>
  );
}
