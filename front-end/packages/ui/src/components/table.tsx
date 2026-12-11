import { cn } from "../lib/utils";
import { ScrollAreaHorizontal } from "./scroll-area";

/**
 * 표. 칸 글자는 줄바꿈하지 않아 좁은 화면에서도 표가 깨지지 않고(최소 폭 = 내용 폭), 넘치면 공통 가로 스크롤로 넘깁니다.
 * 긴 설명 칸만 줄바꿈하려면 해당 칸에 whitespace-normal과 최소 폭(min-w-*)을 줍니다.
 */
export function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <ScrollAreaHorizontal role={undefined} tabIndex={-1}>
      <table {...props} className={cn(
        "w-full min-w-max caption-bottom border-collapse text-sm leading-normal [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap",
        "[&_th]:h-10 [&_th]:px-2 [&_th]:text-start [&_th]:font-medium [&_td]:px-2 [&_td]:py-2",
        "[&_thead_tr]:border-b [&_tbody_tr]:border-b [&_tbody_tr]:transition-colors [&_tbody_tr:hover]:bg-muted",
        "[&_tfoot]:border-t [&_tfoot]:bg-muted [&_tfoot]:font-medium [&_caption]:mt-4 [&_caption]:text-muted-foreground",
        className
      )} />
    </ScrollAreaHorizontal>
  );
}
