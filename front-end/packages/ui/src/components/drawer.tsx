"use client";

import { useRef, type ComponentProps, type ReactNode } from "react";
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
import { BackgroundHold } from "../lib/layer-state";
import { cn } from "../lib/utils";

const Drawer = DrawerPrimitive.Root;
const DrawerTrigger = DrawerPrimitive.Trigger;
const DrawerClose = DrawerPrimitive.Close;
const DrawerTitle = DrawerPrimitive.Title;
const DrawerDescription = DrawerPrimitive.Description;

function DrawerPanel({ className, overlayClassName, children, ...props }: DrawerPrimitive.Popup.Props & {
  overlayClassName?: string;
}) {
  return (
    <DrawerPrimitive.Portal>
      <BackgroundHold />
      <DrawerPrimitive.Backdrop
        data-slot="drawer-overlay"
        data-motion="fade"
        className={cn("fixed inset-0 z-50 bg-black/10 supports-backdrop-filter:backdrop-blur-xs", overlayClassName)}
      />
      <DrawerPrimitive.Viewport className="pointer-events-none fixed inset-0 z-50">
        <DrawerPrimitive.Popup
          {...props}
          data-slot="drawer-panel"
          data-motion="slide"
          className={cn(
            "pointer-events-auto absolute flex flex-col bg-popover text-popover-foreground outline-none",
            "data-[swipe-direction=down]:inset-x-0 data-[swipe-direction=down]:bottom-0",
            "data-[swipe-direction=up]:inset-x-0 data-[swipe-direction=up]:top-0",
            "data-[swipe-direction=left]:inset-y-0 data-[swipe-direction=left]:left-0",
            "data-[swipe-direction=right]:inset-y-0 data-[swipe-direction=right]:right-0",
            className,
          )}
        >
          {children}
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPrimitive.Portal>
  );
}

function DrawerBody({ className, ...props }: DrawerPrimitive.Content.Props) {
  return (
    <DrawerPrimitive.Content
      data-slot="drawer-body"
      data-base-ui-swipe-ignore=""
      className={cn("min-h-0", className)}
      {...props}
    />
  );
}

function DrawerGrip({ className, orientation = "horizontal", ...props }: ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical";
}) {
  const vertical = orientation === "vertical";
  return (
    <div
      {...props}
      aria-hidden="true"
      data-slot="drawer-grip"
      className={cn(
        "flex shrink-0 cursor-grab touch-none items-center justify-center select-none active:cursor-grabbing",
        vertical ? "h-20 w-11" : "h-11 w-20",
        className,
      )}
    >
      <span className={cn("rounded-full bg-muted-foreground", vertical ? "h-10 w-1" : "h-1 w-10")} />
    </div>
  );
}

function DrawerSwipeArea({ className, ...props }: DrawerPrimitive.SwipeArea.Props) {
  return <DrawerPrimitive.SwipeArea data-slot="drawer-swipe-area" className={cn("touch-none", className)} {...props} />;
}

/**
 * 앱 공통 하단 시트. 손잡이 + 제목(왼쪽 정렬, 앞에 로고·카드 이미지) + 본문 + 아래 고정 버튼 묶음입니다.
 * 제목이 가운데인 시트는 align="center"를 씁니다. 화면이 넓어도 앱 화면 틀(48rem)보다 넓어지지 않습니다.
 */
function DrawerSheet({ open, onClose, title, description, leading, align = "start", footer, children, className }: {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  /** 제목 왼쪽에 둘 로고·이미지(약 48px) */
  leading?: ReactNode;
  align?: "start" | "center";
  /** 아래에 고정할 버튼. 여러 개면 같은 폭으로 나눕니다. */
  footer?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  return (
    <Drawer open={open} onOpenChange={(next) => { if (!next) onClose(); }}>
      <DrawerPanel
        initialFocus={titleRef}
        overlayClassName="bg-black/30 supports-backdrop-filter:backdrop-blur-sm"
        className={cn("mx-auto max-h-[90%] w-full max-w-3xl rounded-t-[1.25rem] bg-background pb-[env(safe-area-inset-bottom)]", className)}
      >
        <DrawerGrip className="mx-auto h-5 w-20" />
        <DrawerBody className="flex min-h-0 flex-1 flex-col">
          <header className={cn("flex shrink-0 items-center gap-3 px-5 py-3", align === "center" && "justify-center text-center")}>
            {leading}
            <div className="min-w-0">
              <DrawerTitle ref={titleRef} tabIndex={-1} className="text-lg leading-normal font-bold outline-none">{title}</DrawerTitle>
              {description && <div className="text-sm leading-normal text-muted-foreground">{description}</div>}
            </div>
          </header>
          {children && <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-3 pb-5">{children}</div>}
        </DrawerBody>
        {footer && <div className="flex shrink-0 gap-2 px-5 pt-3 pb-5 [&>*]:min-w-0 [&>*]:flex-1">{footer}</div>}
      </DrawerPanel>
    </Drawer>
  );
}

export {
  Drawer, DrawerSheet, DrawerBody, DrawerClose, DrawerDescription, DrawerGrip,
  DrawerPanel, DrawerSwipeArea, DrawerTitle, DrawerTrigger,
};
