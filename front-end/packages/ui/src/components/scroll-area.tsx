"use client";

import { useRef, type PointerEvent } from "react";
import { ScrollArea as Primitive } from "@base-ui/react/scroll-area";
import { cn } from "../lib/utils";
import "./scroll-area.css";

type ScrollAreaProps = Omit<React.ComponentProps<"div">, "dir"> & {
  /** 표시할 스크롤바 방향. 기본은 세로·가로 모두입니다. */
  scrollbars?: "vertical" | "horizontal" | "both";
  /** 실제로 스크롤되는 영역(viewport)의 클래스. 안쪽 여백 등을 바꿀 때 씁니다. */
  viewportClassName?: string;
  /** PC에서 마우스로 끌어 스크롤합니다. 끌고 난 직후의 클릭(링크 이동)은 막습니다. */
  dragScroll?: boolean;
};

/** 마우스 끌기 스크롤. 터치·펜은 브라우저 기본 스크롤을 그대로 씁니다. */
function useDragScroll(enabled: boolean) {
  const moved = useRef(false);
  if (!enabled) return {};
  return {
    onPointerDown(event: PointerEvent<HTMLDivElement>) {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      // 링크·이미지의 브라우저 기본 끌기(드래그 앤 드롭)가 시작되면 pointer 이벤트가 끊기므로 막습니다. 클릭은 그대로 발생합니다.
      event.preventDefault();
      const viewport = event.currentTarget;
      const start = { x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop };
      moved.current = false;
      const move = (next: globalThis.PointerEvent) => {
        const dx = next.clientX - start.x;
        const dy = next.clientY - start.y;
        if (!moved.current && Math.hypot(dx, dy) < 5) return;
        moved.current = true;
        viewport.dataset.dragging = "";
        viewport.scrollLeft = start.left - dx;
        viewport.scrollTop = start.top - dy;
      };
      const end = () => {
        delete viewport.dataset.dragging;
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", end);
        window.removeEventListener("pointercancel", end);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", end);
      window.addEventListener("pointercancel", end);
    },
    onClickCapture(event: React.MouseEvent<HTMLDivElement>) {
      if (!moved.current) return;
      moved.current = false;
      event.preventDefault();
      event.stopPropagation();
    },
    onDragStart(event: React.DragEvent<HTMLDivElement>) {
      event.preventDefault();
    },
  };
}

/**
 * 콘텐츠가 넘치는 영역에 가로·세로 스크롤을 제공합니다.
 * 스크롤바는 평소에 숨기고 스크롤하거나 마우스를 올렸을 때만 얇게 나타납니다.
 */
export function ScrollArea({ className, viewportClassName, scrollbars = "both", dragScroll = false, children, ...props }: ScrollAreaProps) {
  const drag = useDragScroll(dragScroll);
  return (
    <Primitive.Root className={cn("lounge-scroll-area relative max-h-64 rounded-md border bg-background", className)}>
      <Primitive.Viewport
        role="region"
        tabIndex={0}
        {...props}
        {...drag}
        className={cn("max-h-[inherit] overscroll-contain rounded-[inherit] p-4 outline-none focus-visible:outline-2 focus-visible:outline-ring", dragScroll && "cursor-grab select-none data-dragging:cursor-grabbing", viewportClassName)}
      >
        {children}
      </Primitive.Viewport>
      {scrollbars !== "horizontal" && <ScrollBar orientation="vertical" />}
      {scrollbars !== "vertical" && <ScrollBar orientation="horizontal" />}
    </Primitive.Root>
  );
}

function ScrollBar({ orientation }: { orientation: "vertical" | "horizontal" }) {
  return (
    <Primitive.Scrollbar orientation={orientation} className="lounge-scroll-bar">
      <Primitive.Thumb className="lounge-scroll-thumb" />
    </Primitive.Scrollbar>
  );
}
