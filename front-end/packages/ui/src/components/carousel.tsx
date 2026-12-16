"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { LoungeIcon } from "./icon";
import { Button } from "./button";
import "./edge-fade.css";

export function Carousel({ slides, orientation = "horizontal", spacing = "default", showPosition = false }: {
  slides: ReactNode[];
  orientation?: "horizontal" | "vertical";
  spacing?: "default" | "tight";
  showPosition?: boolean;
}) {
  const vertical = orientation === "vertical";
  const track = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  const update = useCallback((node: HTMLDivElement) => {
    const item = node.firstElementChild as HTMLElement | null;
    const offset = vertical ? node.scrollTop : node.scrollLeft;
    const extent = vertical ? node.clientHeight : node.clientWidth;
    const total = vertical ? node.scrollHeight : node.scrollWidth;
    const step = item && (vertical ? item.offsetHeight : item.offsetWidth);
    setPosition(step ? Math.max(0, Math.ceil((offset - 1) / step)) : 0);
    setAtEnd(offset + extent >= total - 1);
  }, [vertical]);
  useEffect(() => {
    const node = track.current;
    if (!node) return;
    update(node);
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => update(node));
    observer.observe(node);
    return () => observer.disconnect();
  }, [slides.length, update, spacing]);
  function move(direction: number) {
    const node = track.current;
    const slide = node?.firstElementChild as HTMLElement | null;
    if (node && slide) node.scrollBy(vertical ? { top: direction * slide.offsetHeight } : { left: direction * slide.offsetWidth });
  }
  if (!slides.length) return null;
  return (
    <section aria-label="슬라이드" className={`flex w-full items-center gap-4 ${vertical ? "flex-col" : ""}`}>
      <Button
        type="button"
        variant="secondary"
        size="icon-xs"
        className="size-8 [&_svg]:size-4"
        disabled={position === 0}
        aria-label="이전"
        onClick={() => move(-1)}
      >
        <LoungeIcon name={vertical ? "arrow-up" : "arrow-left"} />
      </Button>
      <div className="min-w-0 flex-1">
        {/* 가로형은 앞뒤에 슬라이드가 남아 있으면 공통 양쪽 흐림을 보여 줍니다. */}
        <div
          className={vertical ? undefined : "lounge-edge-fade relative"}
          data-edge-fade-start={!vertical && position > 0 ? "" : undefined}
          data-edge-fade-end={!vertical && !atEnd ? "" : undefined}
        >
          <div
            className={`flex snap-mandatory motion-safe:scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${vertical ? "h-[16.375rem] w-80 max-w-full flex-col snap-y overflow-y-auto" : "snap-x overflow-x-auto"}`}
            ref={track}
            onScroll={(e) => update(e.currentTarget)}
          >
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`flex min-w-0 snap-start items-stretch p-1 ${vertical ? "flex-[0_0_8.1875rem] pt-2" : `flex-[0_0_8.8125rem] ${spacing === "tight" ? "pr-1" : "pr-5"}`}`}
              >
                <div className={`grid w-full place-items-center rounded-xl border bg-card px-3 text-center font-semibold text-card-foreground ${vertical ? "text-3xl" : "min-h-[9.8125rem] text-2xl"}`}>
                  {slide}
                </div>
              </div>
            ))}
          </div>
        </div>
        <output className={showPosition ? "block text-center text-sm text-muted-foreground" : "sr-only"}>
          {showPosition && "슬라이드 "}{Math.min(position + 1, slides.length)} / {slides.length}
        </output>
      </div>
      <Button
        type="button"
        variant="secondary"
        size="icon-xs"
        className="size-8 [&_svg]:size-4"
        disabled={atEnd}
        aria-label="다음"
        onClick={() => move(1)}
      >
        <LoungeIcon name={vertical ? "arrow-down" : "arrow-right"} />
      </Button>
    </section>
  );
}
