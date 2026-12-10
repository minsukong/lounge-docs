"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export function MessageScroller({ className, children, ref, preserveOnPrepend, ...props }: React.ComponentProps<"div"> & { preserveOnPrepend?: boolean }) {
  const viewport = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => viewport.current!, []);
  const first = React.useRef<Element | null>(null);
  const previousHeight = React.useRef(0);
  const atEnd = React.useRef(true);
  React.useLayoutEffect(() => {
    const element = viewport.current;
    if (!element) return;
    if (preserveOnPrepend && first.current && first.current !== element.firstElementChild && element.contains(first.current)) {
      element.scrollTop += element.scrollHeight - previousHeight.current;
    } else if (atEnd.current) element.scrollTop = element.scrollHeight;
    first.current = element.firstElementChild;
    previousHeight.current = element.scrollHeight;
  }, [children, preserveOnPrepend]);
  return <div {...props} ref={viewport} role="log" tabIndex={0}
    className={cn("flex min-h-0 max-h-64 flex-col gap-4 overflow-y-auto overscroll-contain p-4 focus-visible:ring-2", preserveOnPrepend && "[overflow-anchor:none]", className)}
    onScroll={(event) => {
      const el = event.currentTarget;
      atEnd.current = el.scrollHeight - el.scrollTop - el.clientHeight < 2;
      props.onScroll?.(event);
    }}>{children}</div>;
}
