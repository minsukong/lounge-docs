"use client";

import type { ComponentProps } from "react";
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

export {
  Drawer, DrawerBody, DrawerClose, DrawerDescription, DrawerGrip,
  DrawerPanel, DrawerSwipeArea, DrawerTitle, DrawerTrigger,
};
