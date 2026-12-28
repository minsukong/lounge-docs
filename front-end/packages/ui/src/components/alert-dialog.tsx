"use client";

import type { ReactNode } from "react";
import { AlertDialog as Primitive } from "@base-ui/react/alert-dialog";
import { Button } from "./button";
import { BackgroundHold } from "../lib/layer-state";
import { cn } from "../lib/utils";

type AlertDialogProps = {
  /** 여는 버튼 글자. 화면에서 open으로 직접 열 때는 넣지 않습니다. */
  trigger?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  onConfirm?: () => void;
  onCancel?: () => void;
  /** null이면 취소 버튼 없이 확인 버튼 하나만 둡니다. */
  cancelLabel?: string | null;
  confirmLabel?: string;
  /** 버튼 아래 보조 링크(Figma 예시 · 보조 링크). */
  link?: { label: string; onClick: () => void };
  media?: ReactNode;
  /** 기본 320px. wide는 긴 문구용 26.5rem. small은 예전 이름으로 기본과 같습니다. */
  width?: "default" | "small" | "wide";
  destructive?: boolean;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onOpenChangeComplete?: (open: boolean) => void;
  initialFocus?: Primitive.Popup.Props["initialFocus"];
  className?: string;
};

/**
 * Figma Dialog(1861:670) 구성의 확인 창입니다. 가운데 정렬, 아이콘 상자(선택), 18px 굵은 제목,
 * 회색 설명, 아래쪽 48px 버튼 두 개(테두리형 + 기본/위험), 보조 링크(선택).
 */
export function AlertDialog({
  trigger, title, description, onConfirm, onCancel, cancelLabel = "취소", confirmLabel = "확인", link, media,
  destructive, defaultOpen, open, onOpenChange, onOpenChangeComplete, initialFocus, width = "default", className,
}: AlertDialogProps) {
  return (
    <Primitive.Root defaultOpen={defaultOpen} open={open} onOpenChange={next => onOpenChange?.(next)} onOpenChangeComplete={onOpenChangeComplete}>
      {trigger != null && <Primitive.Trigger render={<Button variant="outline" />}>{trigger}</Primitive.Trigger>}
      <Primitive.Portal>
        <BackgroundHold />
        <Primitive.Backdrop data-motion="fade" className="fixed inset-0 z-50 bg-black/40 supports-backdrop-filter:backdrop-blur-xs" />
        <Primitive.Popup
          data-motion="scale" data-motion-position="center" initialFocus={initialFocus}
          className={cn("fixed top-1/2 left-1/2 z-50 flex max-w-[calc(100%-2rem)] flex-col gap-4 overflow-hidden rounded-md border bg-popover text-center text-popover-foreground shadow-lg outline-none", width === "wide" ? "w-[26.5rem]" : "w-80", className)}
        >
          <div className="flex flex-col items-center gap-1.5 px-4 pt-6">
            {media && <div className="mb-2 grid size-10 place-items-center rounded-sm bg-muted text-foreground [&_svg]:size-6">{media}</div>}
            <Primitive.Title tabIndex={-1} className="w-full text-lg leading-[1.3] font-bold outline-none">{title}</Primitive.Title>
            {description && <Primitive.Description className="w-full text-sm leading-normal whitespace-pre-line text-muted-foreground">{description}</Primitive.Description>}
          </div>
          <div className="flex flex-col gap-2 px-4 pt-2 pb-4">
            <div className="flex gap-2 [&>*]:min-w-0 [&>*]:flex-1">
              {cancelLabel && <Primitive.Close render={<Button variant="secondary" size="lg" />} onClick={onCancel}>{cancelLabel}</Primitive.Close>}
              <Primitive.Close
                render={<Button variant={destructive ? "destructive" : "default"} size="lg" className={destructive ? "bg-destructive text-white hover:opacity-(--button-destructive-hover-opacity)" : undefined} />}
                onClick={onConfirm}
              >
                {confirmLabel}
              </Primitive.Close>
            </div>
            {link && (
              <button type="button" onClick={link.onClick} className="mx-auto mt-2 text-sm leading-normal font-medium underline underline-offset-4 outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)">
                {link.label}
              </button>
            )}
          </div>
        </Primitive.Popup>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
