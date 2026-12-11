"use client";

import { LoungeIcon } from "./icon";

export function Indicator({ current, total, dots = false, size = "sm", playing, onTogglePlayback, className }: {
  current: number;
  total: number;
  dots?: boolean;
  /** 숫자형 크기. sm=20px(안내 배너 등, Figma Indicator / Counter), md=24px(히어로·광고 배너 Banner Controls) */
  size?: "sm" | "md";
  playing?: boolean;
  onTogglePlayback?: () => void;
  className?: string;
}) {
  if (total <= 0) return null;
  const position = Math.max(1, Math.min(current, total));
  return (
    <span className={"inline-flex items-center gap-1 align-middle" + (className ? " " + className : "")}>
      <span role="status" aria-label={position + " / " + total} className={dots ? "inline-flex items-center gap-2" : (size === "md" ? "h-6" : "h-5") + " inline-flex items-center gap-0.5 rounded-full bg-black/40 px-2 text-[0.6875rem] leading-none text-white"}>
        {dots ? Array.from({ length: total }, (_, i) => <span key={i} aria-hidden className={i + 1 === position ? "h-1.5 w-[1.125rem] rounded-full bg-foreground" : "size-1.5 rounded-full bg-muted-foreground/60"} />) : <><span>{position}</span><span aria-hidden className="text-xs">/</span><b className="font-bold">{total}</b></>}
      </span>
      {!dots && onTogglePlayback && <button type="button" aria-label={playing ? "자동 재생 일시 정지" : "자동 재생 시작"} onClick={onTogglePlayback} className={(size === "md" ? "size-6" : "size-5") + " grid place-items-center rounded-full bg-black/40 text-white outline-none focus-visible:ring-2 focus-visible:ring-ring"}>
        {playing ? <LoungeIcon name="pause" aria-hidden className="size-3 fill-current" /> : <LoungeIcon name="play" aria-hidden className="size-3 fill-current" />}
      </button>}
    </span>
  );
}
