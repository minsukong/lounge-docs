"use client";

import { useRef, type ReactNode } from "react";
import { Drawer, DrawerBody, DrawerGrip, DrawerPanel, DrawerTitle } from "@lounge/ui/drawer";
import { cn } from "@lounge/ui/utils";

export function AuthSheet({ open, title, children, onDismiss, fullHeight }: {
  open: boolean;
  title: string;
  children: ReactNode;
  onDismiss: () => void;
  fullHeight?: boolean;
}) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  return (
    <Drawer open={open} onOpenChange={(nextOpen) => { if (!nextOpen) onDismiss(); }}>
      <DrawerPanel
        initialFocus={titleRef}
        overlayClassName="bg-black/30 supports-backdrop-filter:backdrop-blur-sm"
        className={cn(
          "mx-auto w-full max-w-md rounded-t-[1.25rem] bg-background px-5 pt-10",
          fullHeight && "!h-[min(45.5rem,90vh)]",
        )}
      >
        <DrawerGrip className="absolute top-0 left-1/2 -translate-x-1/2 [&>span]:-translate-y-3" />
        <DrawerBody className="flex min-h-0 flex-1 flex-col gap-9 overflow-y-auto">
          <DrawerTitle ref={titleRef} tabIndex={-1} className="text-center text-xl leading-tight font-bold outline-none">{title}</DrawerTitle>
          {children}
        </DrawerBody>
      </DrawerPanel>
    </Drawer>
  );
}
