"use client";

import { useState } from "react";
import { Button } from "@lounge/ui/button";
import { ScreenHeading, SubHeaderActions, SubLayout } from "../../components/layout/sub-layout";
import { AuthField, PasswordPair, passwordRules } from "../auth/auth-fields";

/** 비밀번호 변경(G-1, G-2). 새 비밀번호 규칙은 회원가입과 같습니다. */
export function PasswordChangeScreen({ defaultCurrent = "", currentError, onBack, onSave, className }: {
  defaultCurrent?: string;
  /** "현재 비밀번호가 일치하지 않습니다. (2/5회)" */
  currentError?: string;
  onBack?: () => void;
  onSave?: (values: { current: string; next: string }) => void;
  className?: string;
}) {
  const [current, setCurrent] = useState(defaultCurrent);
  const [next, setNext] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const rule = passwordRules.validate(next);
  const valid = Boolean(current) && rule === true && next !== current && next === confirmation;
  return (
    <SubLayout className={className} title="비밀번호 변경" onBack={onBack ?? (() => {})} action={<SubHeaderActions />} footer={<Button size="lg" disabled={!valid} onClick={() => onSave?.({ current, next })}>저장</Button>}>
      <ScreenHeading title="비밀번호 변경" className="mb-7" />
      <AuthField label="현재 비밀번호" requiredMark password clearable={false} autoComplete="current-password" value={current} error={currentError} onChange={(event) => setCurrent(event.currentTarget.value)} />
      <PasswordPair
        className="mt-4" labels={["변경 비밀번호", "변경 비밀번호 확인"]} help="아이디와 같은 문자열, 현재 비밀번호는 쓸 수 없어요."
        password={{ value: next, onChange: (event) => setNext(event.currentTarget.value) }}
        confirmation={{ value: confirmation, onChange: (event) => setConfirmation(event.currentTarget.value) }}
        errors={{ password: next && rule !== true ? rule : next && next === current ? "현재 비밀번호는 쓸 수 없어요." : undefined, confirmation: confirmation && confirmation !== next ? "비밀번호가 일치하지 않습니다." : undefined }}
      />
    </SubLayout>
  );
}
