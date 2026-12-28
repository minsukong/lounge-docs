"use client";

import type { KeyboardEvent } from "react";
import { cn } from "../lib/utils";
import { LoungeIcon } from "./icon";

const defaultDigits = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

/** 간편비밀번호 입력 칸(기본 6칸). 다음에 칠 칸에 포커스 테두리를 보여 줍니다. */
export function PinSlots({ filled, length = 6, invalid = false, className }: { filled: number; length?: number; invalid?: boolean; className?: string }) {
  return (
    <div className={className}>
      <div aria-hidden className="flex justify-center gap-2 min-[22.5rem]:gap-3">
        {Array.from({ length }, (_, index) => (
          <span key={index} className={cn(
            "grid size-9 place-content-center rounded-sm border border-border",
            invalid ? "border-destructive" : index === filled && "border-ring ring-(length:--focus-ring-width) ring-(--focus-ring-color)",
          )}>
            {index < filled && <span className="size-2 rounded-full bg-primary" />}
          </span>
        ))}
      </div>
      <span className="sr-only" role="status">{length}자리 중 {filled}자리 입력됨</span>
    </div>
  );
}

/**
 * 간편비밀번호 전용 숫자 키패드(파란 바탕). 입력값은 화면이 가지고, 키패드는 누른 숫자만 알려 줍니다.
 * 왼쪽 아래 버튼은 화면마다 다릅니다(로그인·잠금: 전체삭제, 결제: 재배열).
 * 보안 키패드 솔루션 연동 전까지 쓰는 화면 요소입니다(연동 규격 TBD).
 */
export function SecureKeypad({ label = "간편 비밀번호 숫자 키패드", digits = defaultDigits, action, onDigit, onDelete, className }: {
  label?: string;
  /** 숫자 놓는 순서 10개(마지막이 맨 아래 가운데). 재배열할 때 바꿔 넣습니다. */
  digits?: string[];
  action: { label: string; onClick: () => void };
  onDigit: (digit: string) => void;
  onDelete: () => void;
  className?: string;
}) {
  function handleKeys(event: KeyboardEvent) {
    if (/^\d$/.test(event.key)) {
      event.preventDefault();
      onDigit(event.key);
    } else if (event.key === "Backspace" || event.key === "Delete") {
      event.preventDefault();
      onDelete();
    }
  }
  const key = "grid h-[clamp(3.5rem,11vh,6.125rem)] place-content-center font-medium outline-none active:bg-white/10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current";
  return (
    <div role="group" aria-label={label} onKeyDown={handleKeys} className={cn("grid shrink-0 grid-cols-3 rounded-t-xl bg-primary text-primary-foreground", className)}>
      {digits.slice(0, 9).map((digit) => <button key={digit} type="button" className={key} onClick={() => onDigit(digit)}>{digit}</button>)}
      <button type="button" className={key} onClick={action.onClick}>{action.label}</button>
      <button type="button" className={key} onClick={() => onDigit(digits[9])}>{digits[9]}</button>
      <button type="button" aria-label="한 자리 삭제" className={key} onClick={onDelete}><LoungeIcon name="delete" className="size-6" /></button>
    </div>
  );
}
