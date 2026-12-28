"use client";

import { useEffect, useState } from "react";

/** 남은 초를 1초마다 줄입니다. 기기 시계 기준 마감 시각으로 계산해 화면이 잠깐 멈춰도 어긋나지 않습니다. */
export function useCountdown(seconds?: number) {
  const [remaining, setRemaining] = useState(seconds);

  useEffect(() => {
    if (seconds === undefined || seconds <= 0) return;
    const deadline = Date.now() + seconds * 1000;
    const interval = window.setInterval(() => {
      const next = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(next);
      if (next === 0) window.clearInterval(interval);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [seconds]);

  return remaining;
}

/** 초 → "12:40:22" */
export function formatDuration(seconds: number) {
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].map((part) => String(part).padStart(2, "0")).join(":");
}
