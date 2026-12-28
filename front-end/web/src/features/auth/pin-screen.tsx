"use client";

import { useState } from "react";
import { Button } from "@lounge/ui/button";
import { LoungeIcon } from "@lounge/ui/icon";
import { PinSlots, SecureKeypad } from "@lounge/ui/secure-keypad";
import { AuthHeading } from "./auth-layout";
import type { AuthActionHandler, PinMode } from "./auth.types";

const pinLength = 6;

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

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex min-h-48 flex-1 flex-col items-center justify-center gap-9 py-5">
        <AuthHeading>{mode === "login" ? "간편 비밀번호 입력" : mode === "confirm" ? "잠금 비밀번호 재입력" : "잠금 비밀번호 입력"}</AuthHeading>
        <div className="flex flex-col items-center gap-2">
          <PinSlots filled={filled} length={pinLength} />
          {mode === "login" && <Button type="button" variant="link" onClick={() => onAction({ type: "reset-pin" })}>
            간편 비밀번호 재설정 <LoungeIcon name="pencil" className="size-4" aria-hidden />
          </Button>}
        </div>
      </div>
      <SecureKeypad
        className="-mx-5"
        action={{ label: "전체삭제", onClick: () => setPin("") }}
        onDigit={enter}
        onDelete={() => setPin((current) => current?.slice(0, -1) ?? "")}
      />
    </div>
  );
}
