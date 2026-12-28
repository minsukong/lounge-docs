"use client";

import { useEffect, useState, type ComponentProps } from "react";
import { Button } from "@lounge/ui/button";
import { LoungeIcon } from "@lounge/ui/icon";
import { AuthField } from "./auth-fields";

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

export const expiredMessage = "유효시간이 만료되었습니다. 인증번호를 재발송해주세요.";

/** 인증 남은 시간: 입력칸 오른쪽 바깥, 시계 아이콘 + 빨간 mm:ss(Figma C-2). */
export function CountdownTimer({ remaining }: { remaining: number }) {
  return (
    <p className="flex shrink-0 items-center gap-1 text-sm leading-normal tabular-nums text-destructive">
      <LoungeIcon name="timer" className="size-4 text-muted-foreground" aria-hidden />
      <span className="sr-only">인증번호 남은 시간</span>
      <time dateTime={"PT" + remaining + "S"}>
        {String(Math.floor(remaining / 60)).padStart(2, "0")}:{String(remaining % 60).padStart(2, "0")}
      </time>
    </p>
  );
}

export function VerificationCodeField({ field, remaining, error, hideLabel, confirm, defaultValue }: {
  field: Pick<ComponentProps<"input">, "name" | "onChange" | "onBlur" | "ref">;
  remaining?: number;
  error?: string;
  hideLabel?: boolean;
  /** 입력칸 옆 확인 버튼(회원가입 이메일 인증). 찾기 화면은 아래 큰 확인 버튼으로 제출합니다. */
  confirm?: boolean;
  defaultValue?: string;
}) {
  const expired = remaining === 0;
  return (
    <AuthField
      {...field}
      defaultValue={defaultValue}
      label="인증번호" requiredMark hideLabel={hideLabel} inputMode="numeric" autoComplete="one-time-code"
      placeholder="인증번호를 입력해주세요."
      error={error ?? (expired ? expiredMessage : undefined)}
      action={(remaining !== undefined || confirm) && (
        <>
          {remaining !== undefined && <CountdownTimer remaining={remaining} />}
          {confirm && <Button type="submit" variant="secondary" className="min-w-[5.125rem]" disabled={expired}>확인</Button>}
        </>
      )}
    />
  );
}
