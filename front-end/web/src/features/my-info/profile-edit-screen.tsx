"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@lounge/ui/button";
import { DescriptionList, type DescriptionItem } from "@lounge/ui/description-list";
import { useCountdown } from "@lounge/ui/use-countdown";
import { ScreenHeading, SubHeaderActions, SubLayout } from "../../components/layout/sub-layout";
import { AuthField } from "../auth/auth-fields";

function Notes({ items }: { items: ReactNode[] }) {
  return <ul className="mt-2 grid gap-0.5 text-xs leading-normal text-muted-foreground">{items.map((item, index) => <li key={index} className="flex gap-1"><span aria-hidden>※</span><span className="min-w-0 break-keep">{item}</span></li>)}</ul>;
}

export type ProfileEditProps = {
  /** 바꿀 수 없는 회원 정보(아이디·이름 등) */
  summary: DescriptionItem[];
  /** 만 14세 미만 회원의 보호자 정보 */
  guardian?: DescriptionItem[];
  /** 내국인: 본인인증으로 이름·성별·번호를 바꿉니다. 외국인·어린이는 고객센터 안내만 보입니다. */
  identityEditable?: boolean;
  email: string;
  /** verified 인증완료 · unverified 인증 전(발송 가능) · sent 인증번호 입력 중 */
  emailStatus?: "verified" | "unverified" | "sent";
  emailError?: string;
  code?: string;
  remainingSeconds?: number;
  englishName: string;
  onBack?: () => void;
  onIdentity?: () => void;
  onSendCode?: (email: string) => void;
  onVerifyCode?: (code: string) => void;
  onSave?: (values: { email: string }) => void;
  className?: string;
};

/** 회원정보 변경(F-1, F-2, F-5~F-7) */
export function ProfileEditScreen({ summary, guardian, identityEditable = false, email: savedEmail, emailStatus = "verified", emailError, code: defaultCode = "", remainingSeconds, englishName, onBack, onIdentity, onSendCode, onVerifyCode, onSave, className }: ProfileEditProps) {
  const [email, setEmail] = useState(savedEmail);
  const [code, setCode] = useState(defaultCode);
  const remaining = useCountdown(remainingSeconds);
  const status = email === savedEmail ? emailStatus : "unverified";
  return (
    <SubLayout className={className} title="회원정보 변경" onBack={onBack ?? (() => {})} action={<SubHeaderActions />} footer={<Button size="lg" onClick={() => onSave?.({ email })}>저장</Button>}>
      <ScreenHeading title="회원정보 변경" className="mb-3" />
      <DescriptionList items={summary} className="gap-4 rounded-md bg-muted px-4 py-4.5" />
      {identityEditable ? (
        <>
          <Button variant="secondary" className="mt-4 w-full" onClick={onIdentity}>본인인증 정보 변경</Button>
          <Notes items={["명의도용 방지를 위해 본인확인을 통해서만 수정한 개인정보를 저장할 수 있습니다.", "본인확인 시 한글성명, 성별, 휴대폰번호가 자동 업데이트 됩니다."]} />
        </>
      ) : <Notes items={["이름은 고객센터를 통해서 변경해주세요."]} />}
      {guardian && (
        <>
          <DescriptionList items={guardian} className="mt-4 gap-4 rounded-md bg-muted px-4 py-4.5" />
          <Button variant="secondary" className="mt-4 w-full" onClick={onIdentity}>보호자 인증정보 변경</Button>
        </>
      )}
      <div className="mt-9 grid gap-5">
        <AuthField label="이메일" requiredMark type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.currentTarget.value)} error={emailError} help={status === "verified" ? "자주 이용하는 이메일 주소를 입력해주세요." : undefined}
          action={<Button variant="secondary" disabled={status === "verified"} onClick={() => onSendCode?.(email)}>{{ verified: "인증완료", unverified: "인증번호 발송", sent: "재발송" }[status]}</Button>} />
        {status === "sent" && (
          <AuthField label="인증번호" requiredMark inputMode="numeric" autoComplete="one-time-code" value={code} onChange={(event) => setCode(event.currentTarget.value.replace(/\D/g, "").slice(0, 6))}
            trailing={remaining !== undefined && <time className="text-sm tabular-nums text-destructive">{String(Math.floor(remaining / 60)).padStart(2, "0")}:{String(remaining % 60).padStart(2, "0")}</time>}
            action={<Button variant="secondary" disabled={code.length !== 6} onClick={() => onVerifyCode?.(code)}>확인</Button>} />
        )}
        <div>
          <AuthField label="영문성명" readOnly value={englishName} />
          <Notes items={["여권 이름과 같아야 공항 라운지 이용 가능합니다.", "영문 성명 수정은 고객센터로 접수해주세요."]} />
        </div>
      </div>
    </SubLayout>
  );
}
