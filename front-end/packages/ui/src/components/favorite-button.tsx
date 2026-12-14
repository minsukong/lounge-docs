"use client";

import { useState, type ComponentProps } from "react";
import { Heart } from "lucide-react";
import { cn } from "../lib/utils";

type FavoriteButtonProps = Omit<ComponentProps<"button">, "children" | "onChange"> & {
  /** 찜한 대상 이름. 스크린 리더에 "<이름> 찜"으로 읽힙니다. */
  label: string;
  /** 찜 여부(제어형). 없으면 버튼이 직접 상태를 가집니다. */
  pressed?: boolean;
  /** 비제어형일 때 처음 찜 여부 */
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
};

/**
 * 찜 버튼(Figma icon/heart_line · heart_fill). 사진 위에 올리는 24px 하트입니다.
 * 기본은 흰 선, 선택하면 빨간 채움 + 흰 선입니다. 빨강은 Figma #D32F2F와 가장 가까운 destructive 토큰을 씁니다.
 */
export function FavoriteButton({ label, pressed, defaultPressed = false, onPressedChange, className, onClick, ...props }: FavoriteButtonProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultPressed);
  const selected = pressed ?? uncontrolled;
  return (
    <button
      type="button"
      {...props}
      aria-label={`${label} 찜`}
      aria-pressed={selected}
      data-slot="favorite-button"
      className={cn(
        "grid size-6 place-items-center rounded-sm text-white outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
        className,
      )}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (pressed === undefined) setUncontrolled(!selected);
        onPressedChange?.(!selected);
      }}
    >
      <Heart aria-hidden strokeWidth={2} className={cn("size-full", selected ? "fill-destructive" : "fill-none")} />
    </button>
  );
}
