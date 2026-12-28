"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { FloatingButton } from "@lounge/ui/floating-button";
import { LoungeIcon } from "@lounge/ui/icon";
import { useBackgroundHeld } from "@lounge/ui/layer-state";
import { cn } from "@lounge/ui/utils";
import { useAppLayerOpen } from "./app-layer";

/**
 * 앱 화면 틀: 헤더 고정 · 본문 스크롤 · 하단 고정.
 * 폭은 화면을 그대로 채웁니다. 기본(app)은 앱에 들어가는 화면 틀로 태블릿 폭(48rem)까지만 늘어나고,
 * 그보다 넓으면 가운데에 둡니다. 나중에 PC까지 풀 반응형으로 펼칠 화면은 width="full"을 씁니다.
 * 본문을 스크롤하면 하단 오른쪽에 Top 버튼을 노출합니다(Figma 공통 · 바텀, 플로팅 구성).
 * 화면 틀은 컨테이너(@container)라 안쪽 반응형(@min-[…]:, cqi 단위)은 브라우저 폭이 아니라 이 틀의 폭을 따릅니다.
 * 플로팅 버튼(퀵 메뉴·Top 버튼)이 마지막 콘텐츠를 가리지 않도록 본문 끝에 '버튼 묶음 높이 + 12px'만큼 여유를 둡니다.
 * 여유는 Top 버튼이 아직 안 나온 맨 위에서도 Top 버튼 자리까지 계산해 두어, 스크롤 여부와 상관없이 늘 같습니다(버튼 위치는 그대로).
 * 전체 메뉴가 열려 있으면(app-layer) 플로팅 버튼과 그 여유 공간을 모두 뺍니다. 하단 메뉴는 그대로 둡니다.
 * 모달·시트·드로어·퀵 메뉴처럼 뒤 화면을 멈추는 층이 열리면 본문 스크롤을 잠그고 스크롤바를 숨깁니다(layer-state).
 * Top 버튼 노출 기준 스크롤 거리는 기획 확정 전까지 '조금이라도 내려갔을 때'로 둡니다(TBD).
 */
export function AppLayout({ header, footer, floating, topButton = true, children, className, width = "app" }: {
  header: ReactNode;
  /** 하단 고정 영역(메인은 하단 메뉴). 없으면 기기 하단 안전 영역만 둡니다. */
  footer?: ReactNode;
  /** Top 버튼 위에 함께 띄울 버튼(메인은 퀵 메뉴) */
  floating?: ReactNode;
  /** 스크롤하면 나타나는 Top 버튼. 입력·확인처럼 짧은 화면은 끄면 본문 끝 여유 공간도 함께 빠집니다. */
  topButton?: boolean;
  children: ReactNode;
  className?: string;
  /** app: 앱 화면 틀(최대 48rem, 태블릿까지) · full: 최대 폭 없이 화면을 끝까지 채움 */
  width?: "app" | "full";
}) {
  const content = useRef<HTMLElement>(null);
  const allMenuOpen = useAppLayerOpen("all-menu");
  const floatingHidden = allMenuOpen || (!topButton && !floating);
  const [scrolled, setScrolled] = useState(false);
  const floatingStack = useRef<HTMLDivElement>(null);
  const [floatingHeight, setFloatingHeight] = useState(0);
  const held = useBackgroundHeld();
  useLayoutEffect(() => {
    const node = content.current;
    if (!held || !node) return;
    // 스크롤바가 자리를 차지하는 환경(PC)에서는 그 폭만큼 여백을 남겨 본문이 옆으로 밀리지 않게 합니다.
    const scrollbarWidth = node.offsetWidth - node.clientWidth;
    node.style.overflow = "hidden";
    node.style.paddingRight = `${scrollbarWidth}px`;
    return () => {
      node.style.overflow = "";
      node.style.paddingRight = "";
    };
  }, [held]);
  useEffect(() => {
    const node = floatingStack.current;
    if (!node || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => setFloatingHeight(node.offsetHeight));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div className={cn("@container mx-auto flex h-screen w-full flex-col bg-background supports-[height:100dvh]:h-dvh", width === "app" && "max-w-3xl", className)}>
      <div className="shrink-0">{header}</div>
      <main
        ref={content}
        id="main-content"
        data-motion="screen-enter"
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
        onScroll={(event) => setScrolled(event.currentTarget.scrollTop > 0)}
      >
        {children}
        {/* 플로팅 버튼 묶음 높이 + 하단과의 간격(mb-3 12px) + 마지막 콘텐츠와 띄울 간격(12px) */}
        {!floatingHidden && (
          <div
            aria-hidden
            data-slot="floating-space"
            className="shrink-0"
            style={{
              height: scrolled
                ? `${floatingHeight + 24}px`
                : `calc(${floatingHeight + 24}px + var(--floating-button-height)${floatingHeight > 0 ? " + 0.5rem" : ""})`,
            }}
          />
        )}
      </main>
      <div className={cn("relative shrink-0", !footer && "pb-[env(safe-area-inset-bottom)]")}>
        {/* 플로팅 버튼은 본문 위 요소(가로 스크롤 흐림 z-1 등)보다 위에 둡니다. */}
        <div ref={floatingStack} className="absolute right-5 bottom-full z-20 mb-3 flex flex-col items-end gap-2">
          {!floatingHidden && floating}
          {!floatingHidden && topButton && scrolled && (
            <FloatingButton
              variant="outline"
              aria-label="맨 위로"
              onClick={() => content.current?.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <LoungeIcon name="arrow-up-to-line" size={16} />
            </FloatingButton>
          )}
        </div>
        {footer}
      </div>
    </div>
  );
}
