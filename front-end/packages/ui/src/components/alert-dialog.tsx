"use client";

import { AlertDialog as Primitive } from "@base-ui/react/alert-dialog";
import { Button } from "./button";

type AlertDialogProps = {
  trigger: string; title: string; description: string; onConfirm: () => void;
  cancelLabel?: string; confirmLabel?: string; defaultOpen?: boolean;
  media?: React.ReactNode;
  width?: "default" | "small" | "wide";
  destructive?: boolean;
};

export function AlertDialog({ trigger, title, description, onConfirm, cancelLabel = "취소", confirmLabel = "확인", media, destructive, defaultOpen, width = "default" }: AlertDialogProps) {
  return (
    <Primitive.Root defaultOpen={defaultOpen}>
      <Primitive.Trigger render={<Button variant="outline" />}>{trigger}</Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Backdrop data-motion="fade" className="fixed inset-0 z-50 bg-black/40" />
        <Primitive.Popup data-motion="scale" data-motion-position="center" className={`fixed top-1/2 left-1/2 z-50 grid ${width === "wide" ? "w-[26.5rem]" : "w-80"} max-w-[calc(100%-2rem)] overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-lg`}>
          <div className={width === "wide" && media ? "grid grid-cols-[2.5rem_1fr] items-start gap-x-4 gap-y-1.5 p-4" : width === "small" ? "grid justify-items-center gap-1.5 p-4 text-center" : "grid gap-1.5 p-4"}>
            {media && <div className={`grid size-10 place-items-center rounded-lg ${width === "wide" ? "row-span-2" : ""} ${destructive ? "bg-destructive-subtle text-destructive" : "bg-muted"}`}>{media}</div>}
            <Primitive.Title className="text-base leading-normal font-semibold">{title}</Primitive.Title>
            <Primitive.Description className="text-sm leading-normal text-muted-foreground">{description}</Primitive.Description>
          </div>
          <div className={`flex justify-end gap-2 border-t bg-muted/50 p-4 ${width === "small" ? "[&>button]:flex-1" : ""}`}>
            <Primitive.Close render={<Button variant="secondary" size="lg" />}>{cancelLabel}</Primitive.Close>
            <Primitive.Close render={<Button variant={destructive ? "destructive" : "default"} size="lg" />} onClick={onConfirm}>{confirmLabel}</Primitive.Close>
          </div>
        </Primitive.Popup>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
