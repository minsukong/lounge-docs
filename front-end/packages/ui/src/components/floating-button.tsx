import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

const floatingButtonVariants = cva(
  "pressable inline-flex shrink-0 items-center justify-center gap-1 rounded-full text-base leading-none font-medium whitespace-nowrap shadow-[4px_4px_2px_rgb(0_0_0/0.25)] outline-none select-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        /** 퀵 메뉴 열기 */
        primary: "bg-primary text-primary-foreground",
        /** 맨 위로 이동(Top) */
        outline: "border border-foreground bg-background text-foreground",
        /** 퀵 메뉴 닫기처럼 테두리 없는 흰 버튼 */
        surface: "bg-background text-foreground",
      },
      size: {
        default: "h-(--floating-button-height) w-(--floating-button-width) px-1",
        icon: "size-(--floating-button-icon-only-size)",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

/** 화면 하단 오른쪽에 떠 있는 버튼(퀵 메뉴·Top·닫기). 위치는 사용하는 화면에서 정합니다. */
export function FloatingButton({
  className,
  variant,
  size,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof floatingButtonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="floating-button"
      className={cn(floatingButtonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
