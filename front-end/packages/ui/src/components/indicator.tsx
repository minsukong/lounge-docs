"use client";

import { LoungeIcon } from "./icon";

export function Indicator({ current, total, dots = false, playing, onTogglePlayback }: {
  current: number;
  total: number;
  dots?: boolean;
  playing?: boolean;
  onTogglePlayback?: () => void;
}) {
  if (total <= 0) return null;
  const position = Math.max(1, Math.min(current, total));
  return (
    <span className="inline-flex items-center gap-1 align-middle">
      <span role="status" aria-label={position + " / " + total} className={dots ? "inline-flex items-center gap-2" : "inline-flex h-5 items-center gap-0.5 rounded-full bg-black/40 px-2 text-xs text-white"}>
        {dots ? Array.from({ length: total }, (_, i) => <span key={i} aria-hidden className={i + 1 === position ? "h-1.5 w-[1.125rem] rounded-full bg-foreground" : "size-1.5 rounded-full bg-muted-foreground/60"} />) : <><b>{position}</b><span>/</span>{total}</>}
      </span>
      {!dots && onTogglePlayback && <button type="button" aria-label={playing ? "자동 재생 일시 정지" : "자동 재생 시작"} onClick={onTogglePlayback} className="grid size-5 place-items-center rounded-full bg-black/40 text-white">
        {playing ? <LoungeIcon name="pause" aria-hidden className="size-3 fill-current" /> : <LoungeIcon name="play" aria-hidden className="size-3 fill-current" />}
      </button>}
    </span>
  );
}
