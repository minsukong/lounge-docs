import type { ReactNode } from "react";
import { cn } from "../lib/utils";

export type DescriptionItem = { label: ReactNode; value: ReactNode; tone?: "default" | "discount" | "total" };

/**
 * 이름-값 요약(결제정보, 구매 정보, 영수증, 이용권 정보 등).
 * between은 값을 오른쪽 끝에, start는 이름 칸을 같은 폭으로 두고 값을 바로 옆에 놓습니다.
 * tone="total"은 위에 구분선을 두고 굵게, "discount"는 값을 빨간색으로 보여 줍니다.
 */
export function DescriptionList({ items, layout = "between", className }: {
  items: DescriptionItem[];
  layout?: "between" | "start";
  className?: string;
}) {
  return (
    <dl className={cn("grid gap-2 text-sm leading-normal", className)}>
      {items.map(({ label, value, tone = "default" }, index) => (
        <div key={index} className={cn("flex gap-3", layout === "between" && "justify-between", tone === "total" && "border-t pt-3 text-base font-bold")}>
          <dt className={cn("shrink-0", layout === "start" && "w-24", tone !== "total" && "text-bottom-menu-foreground")}>{label}</dt>
          <dd className={cn("min-w-0 break-words", layout === "between" && "text-right", tone === "discount" && "text-destructive")}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
