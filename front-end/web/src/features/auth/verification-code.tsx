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

export function VerificationCodeField({ field, remaining, onResend, error, hideLabel }: {
  field: Pick<ComponentProps<"input">, "name" | "onChange" | "onBlur" | "ref">;
  remaining?: number;
  onResend?: () => void;
  error?: string;
  hideLabel?: boolean;
}) {
  const expired = remaining === 0 && onResend !== undefined;
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <AuthField
        {...field}
        label="인증번호" hideLabel={hideLabel} inputMode="numeric" autoComplete="one-time-code"
        placeholder={hideLabel ? "인증번호를 입력해주세요." : "인증번호를 입력하세요."}
        error={error}
        action={(
          <Button
            type={expired ? "button" : "submit"}
            variant="secondary"
            className="min-w-[4.375rem]"
            onClick={expired ? onResend : undefined}
          >
            {expired ? "재발송" : "확인"}
          </Button>
        )}
      />
      {remaining !== undefined && (
        <p className="flex items-center gap-2 text-sm tabular-nums text-muted-foreground">
          <LoungeIcon name="timer" className="size-4" aria-hidden />
          <span className="sr-only">인증번호 남은 시간</span>
          <time dateTime={"PT" + remaining + "S"}>
            {String(Math.floor(remaining / 60)).padStart(2, "0")}:{String(remaining % 60).padStart(2, "0")}
          </time>
        </p>
      )}
    </div>
  );
}
