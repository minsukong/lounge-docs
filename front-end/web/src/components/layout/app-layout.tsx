"use client";

import { useRef, useState, type ReactNode } from "react";
import { FloatingButton } from "@lounge/ui/floating-button";
import { LoungeIcon } from "@lounge/ui/icon";
import { cn } from "@lounge/ui/utils";

/**
 * 앱 화면 틀: 헤더 고정 · 본문 스크롤 · 하단 고정.
 * 폭은 화면을 그대로 채웁니다. 기본(app)은 앱에 들어가는 화면 틀로 태블릿 폭(48rem)까지만 늘어나고,
 * 그보다 넓으면 가운데에 둡니다. 나중에 PC까지 풀 반응형으로 펼칠 화면은 width="full"을 씁니다.
 * 본문을 스크롤하면 하단 오른쪽에 Top 버튼을 노출합니다(Figma 공통 · 바텀, 플로팅 구성).
 * Top 버튼 노출 기준 스크롤 거리는 기획 확정 전까지 '조금이라도 내려갔을 때'로 둡니다(TBD).
 */
export function AppLayout({ header, footer, floating, children, className, width = "app" }: {
  header: ReactNode;
  /** 하단 고정 영역(메인은 하단 메뉴). 없으면 기기 하단 안전 영역만 둡니다. */
  footer?: ReactNode;
  /** Top 버튼 위에 함께 띄울 버튼(메인은 퀵 메뉴) */
  floating?: ReactNode;
  children: ReactNode;
  className?: string;
  /** app: 앱 화면 틀(최대 48rem, 태블릿까지) · full: 최대 폭 없이 화면을 끝까지 채움 */
  width?: "app" | "full";
}) {
  const content = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  return (
    <div className={cn("mx-auto flex h-screen w-full flex-col bg-background supports-[height:100dvh]:h-dvh", width === "app" && "max-w-3xl", className)}>
      <div className="shrink-0">{header}</div>
      <main
        ref={content}
        id="main-content"
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
        onScroll={(event) => setScrolled(event.currentTarget.scrollTop > 0)}
      >
        {children}
      </main>
      <div className={cn("relative shrink-0", !footer && "pb-[env(safe-area-inset-bottom)]")}>
        <div className="absolute right-5 bottom-full mb-3 flex flex-col items-end gap-2">
          {floating}
          {scrolled && (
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
