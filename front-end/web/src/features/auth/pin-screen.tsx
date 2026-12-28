"use client";

import { useState, type KeyboardEvent } from "react";
import { Button } from "@lounge/ui/button";
import { cn } from "@lounge/ui/utils";
import { LoungeIcon } from "@lounge/ui/icon";
import { AuthHeading } from "./auth-layout";
import type { AuthActionHandler, PinMode } from "./auth.types";

const pinLength = 6;
const keyClass = "h-[clamp(4rem,12vh,6.125rem)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current";
const digits = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

export function PinScreen({ mode, filledSlots = 0, onAction }: {
  mode: PinMode;
  filledSlots?: number;
  onAction: AuthActionHandler;
}) {
  const [pin, setPin] = useState<string | null>(null);
  const filled = pin?.length ?? filledSlots;

  function enter(digit: string) {
    const entered = pin?.length === pinLength ? "" : (pin ?? "");
    const next = entered + digit;
    setPin(next);
    if (next.length === pinLength) onAction({ type: "pin-entered", mode, pin: next });
  }

  function handleKeys(event: KeyboardEvent) {
    if (/^\d$/.test(event.key)) {
      event.preventDefault();
      enter(event.key);
    } else if (event.key === "Backspace" || event.key === "Delete") {
      event.preventDefault();
      setPin((current) => current?.slice(0, -1) ?? "");
    }
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex min-h-48 flex-1 flex-col items-center justify-center gap-9 py-5">
        <AuthHeading>{mode === "login" ? "간편 비밀번호 입력" : mode === "confirm" ? "잠금 비밀번호 재입력" : "잠금 비밀번호 입력"}</AuthHeading>
        <div className="flex flex-col items-center gap-2">
          <div aria-hidden className="flex gap-2 min-[22.5rem]:gap-3">
            {Array.from({ length: pinLength }, (_, index) => (
              <span
                key={index}
                className={cn(
                  "grid size-9 place-content-center rounded-sm border border-border",
                  index === filled && "border-ring ring-(length:--focus-ring-width) ring-(--focus-ring-color)",
                )}
              >
                {index < filled && <span className="size-2 rounded-full bg-primary" />}
              </span>
            ))}
          </div>
          <span className="sr-only" role="status">{pinLength}자리 중 {filled}자리 입력됨</span>
          {mode === "login" && <Button type="button" variant="link" onClick={() => onAction({ type: "reset-pin" })}>
            간편 비밀번호 재설정 <LoungeIcon name="pencil" className="size-4" aria-hidden />
          </Button>}
        </div>
      </div>
      <div className="-mx-5 grid grid-cols-3 gap-px rounded-t-xl bg-primary text-primary-foreground" role="group" aria-label="간편 비밀번호 숫자 키패드">
        {digits.map((digit) => (
          <button key={digit} type="button" className={cn(keyClass, "font-medium")} onKeyDown={handleKeys} onClick={() => enter(digit)}>
            {digit}
          </button>
        ))}
        <button type="button" className={cn(keyClass, "font-medium")} onKeyDown={handleKeys} onClick={() => setPin("")}>전체삭제</button>
        <button type="button" className={cn(keyClass, "font-medium")} onKeyDown={handleKeys} onClick={() => enter("0")}>0</button>
        <button type="button" aria-label="한 자리 삭제" className={cn(keyClass, "grid place-content-center")} onKeyDown={handleKeys} onClick={() => setPin((current) => current?.slice(0, -1) ?? "")}>
          <LoungeIcon name="delete" className="size-6" aria-hidden />
        </button>
      </div>
    </div>
  );
}
