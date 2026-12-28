"use client";

import { useState, type ReactNode } from "react";
import { PinSlots, SecureKeypad } from "@lounge/ui/secure-keypad";
import { cn } from "@lounge/ui/utils";
import { ScreenHeading, SubLayout } from "./sub-layout";

const pinLength = 6;
const ordered = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

/**
 * 간편비밀번호 6자리 입력 화면 공통 틀(간편결제, 앱 잠금 설정·해제).
 * 6자리를 채우면 onComplete로 알리고, 틀렸으면 error를 넘겨 다시 받습니다.
 */
export function PinLayout({ title, hideTitle = false, heading, description, error, filledSlots = 0, link, shuffle = false, onBack, onClose, onComplete, className }: {
  title: string;
  /** 제목 없이 닫기만 두고 가운데 정렬합니다(앱 잠금 비밀번호). */
  hideTitle?: boolean;
  heading: string;
  description?: ReactNode;
  error?: string;
  /** 처음 채워진 칸 수(시안 상태 확인용) */
  filledSlots?: number;
  link?: { label: string; onClick?: () => void };
  /** 결제 키패드처럼 왼쪽 아래 버튼을 '재배열'로 둡니다. 아니면 '전체삭제'. */
  shuffle?: boolean;
  onBack?: () => void;
  onClose?: () => void;
  onComplete?: (pin: string) => void;
  className?: string;
}) {
  const [pin, setPin] = useState<string | null>(null);
  const [digits, setDigits] = useState(ordered);
  const filled = pin?.length ?? filledSlots;
  function enter(digit: string) {
    const next = (pin?.length === pinLength ? "" : pin ?? "") + digit;
    setPin(next);
    if (next.length === pinLength) onComplete?.(next);
  }
  function rearrange() {
    setDigits((current) => current.map((digit) => ({ digit, order: Math.random() })).sort((a, b) => a.order - b.order).map(({ digit }) => digit));
  }
  return (
    <SubLayout className={className} title={title} hideTitle={hideTitle} onBack={onBack} onClose={onClose} flush>
      <div className={cn("flex flex-1 flex-col items-center px-(--fluid-gutter) py-7", hideTitle && "justify-center")}>
        <ScreenHeading size="lg" align="center" title={heading} description={description} />
        <PinSlots filled={filled} length={pinLength} invalid={Boolean(error)} className="mt-8" />
        {error && <p role="alert" className="mt-3 text-center text-sm leading-normal whitespace-pre-line text-destructive">{error}</p>}
        {link && <button type="button" onClick={link.onClick} className="mt-4 rounded-sm text-sm leading-normal font-medium underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring">{link.label}</button>}
      </div>
      <SecureKeypad
        digits={digits}
        action={shuffle ? { label: "재배열", onClick: rearrange } : { label: "전체삭제", onClick: () => setPin("") }}
        onDigit={enter}
        onDelete={() => setPin((current) => current?.slice(0, -1) ?? "")}
      />
    </SubLayout>
  );
}
