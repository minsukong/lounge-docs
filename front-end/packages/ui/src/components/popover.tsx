"use client";

import { Popover as Primitive } from "@base-ui/react/popover";
import { cn } from "../lib/utils";
import { Button } from "./button";

export function Popover({ label, icon, children, title, description, showClose = true, defaultOpen, align = "center", popupClassName }: {
  label: string;
  /** 넣으면 label을 접근 가능한 이름으로 쓰는 아이콘 버튼 트리거가 됩니다. */
  icon?: React.ReactNode;
  children: React.ReactNode; title?: string; description?: string;
  showClose?: boolean; defaultOpen?: boolean; align?: "start" | "center" | "end"; popupClassName?: string;
}) {
  return <Primitive.Root defaultOpen={defaultOpen}>
    {icon
      ? <Primitive.Trigger aria-label={label} render={<Button variant="secondary" size="icon-sm" />}>{icon}</Primitive.Trigger>
      : <Primitive.Trigger render={<Button variant="secondary" size="sm" />}>{label}</Primitive.Trigger>}
    <Primitive.Portal>
      <Primitive.Positioner sideOffset={4} align={align} className="z-50">
        <Primitive.Popup aria-label={title ? undefined : label} className={cn("tlds-popup w-64 max-w-[calc(100vw-2rem)] !gap-3 !p-2.5 text-sm", popupClassName)}>
          {(title || description) && <div className="grid gap-1">
            {title && <Primitive.Title className="font-semibold">{title}</Primitive.Title>}
            {description && <Primitive.Description className="text-muted-foreground">{description}</Primitive.Description>}
          </div>}
          {children}
          {showClose && <Primitive.Close render={<Button variant="outline" size="sm" className="justify-self-end" />}>닫기</Primitive.Close>}
        </Primitive.Popup>
      </Primitive.Positioner>
    </Primitive.Portal>
  </Primitive.Root>;
}
