"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@lounge/ui/button";
import { AuthField, PasswordPair, passwordRules } from "./auth-fields";
import { AuthActions, AuthHeading, AuthTabs, AuthTextButton } from "./auth-layout";
import { RecoveryResult } from "./recovery-result";
import { useCountdown } from "@lounge/ui/use-countdown";
import { VerificationCodeField } from "./verification-code";
import type { AuthActionHandler, AuthView, Channel, ContactFields, RecoveryKind, VerificationView } from "./auth.types";

const channels = [
  { value: "phone", label: "휴대폰 번호로 찾기" },
  { value: "email", label: "이메일로 찾기" },
] as const;

const instructions = {
  phone: ["회원 정보에 등록한 휴대폰 번호와 동일해야", "인증번호를 받으실 수 있습니다."],
  email: ["회원 정보에 등록된 이메일 주소와", "동일해야 인증번호를 받으실 수 있습니다."],
  password: ["회원 정보 확인을 통한 본인인증 후", "비밀번호를 재설정 하실 수 있습니다."],
};

const initialRequest = { step: "request" } as const;

type RecoveryFormProps = {
  kind: RecoveryKind;
  channel: Channel;
  onAction: AuthActionHandler;
};

type Fields = ContactFields & { code: string };
type ChallengeView = Extract<VerificationView, { step: "verify" | "expired" }>;
type RequestView = Extract<VerificationView, { step: "request" }>;

function RecoveryContactForm({ kind, channel, verification, onAction }: RecoveryFormProps & {
  verification: ChallengeView | RequestView;
}) {
  const isPassword = kind === "reset-password";
  const isRequest = verification.step === "request";
  const values = isRequest ? verification.values : verification.destination;
  const remaining = useCountdown(isRequest ? undefined : verification.step === "expired" ? 0 : verification.remainingSeconds);
  const { register, handleSubmit, getValues, trigger, formState: { errors } } = useForm<Fields>({
    defaultValues: {
      accountId: values?.accountId ?? "",
      name: values?.name ?? "",
      contact: values?.contact ?? "",
      code: isRequest ? "" : (verification.code ?? ""),
    },
  });
  const [intro, description] = isPassword ? instructions.password : instructions[channel];
  const channelLabel = channel === "phone" ? "휴대폰 번호" : "이메일";
  const contactPlaceholder = channel === "phone" ? "휴대폰 번호를 입력해주세요." : "이메일 주소를 입력해주세요.";
  const expired = remaining === 0;

  async function sendCode() {
    if (!await trigger(["accountId", "name", "contact"])) return;
    const [accountId, name, contact] = getValues(["accountId", "name", "contact"]);
    onAction({ type: "send-code", purpose: kind, channel, destination: { accountId, name, contact } });
  }

  return (
    <form className="flex flex-1 flex-col" noValidate onSubmit={handleSubmit(({ code, ...destination }) => {
      if (!isRequest && !expired) onAction({ type: "confirm-code", purpose: kind, channel, code, destination });
    })}>
      <p className="pt-5 text-center font-bold">{intro}<br className="hidden min-[21.875rem]:block" />{" "}{description}</p>
      <div className="mt-9 flex flex-col gap-4">
        {isPassword && (
          <AuthField label="아이디" requiredMark placeholder="아이디를 입력해주세요." autoComplete="username"
            {...register("accountId", { required: "아이디를 입력해주세요." })} error={errors.accountId?.message}
          />
        )}
        <AuthField label="이름" requiredMark placeholder="이름을 입력해주세요." autoComplete="name"
          {...register("name", { required: "이름을 입력해주세요." })} error={errors.name?.message}
        />
        <AuthField label={channelLabel} requiredMark placeholder={contactPlaceholder}
          type={channel === "email" ? "email" : "tel"} autoComplete={channel === "email" ? "email" : "tel"}
          action={<Button type="button" variant="secondary" className="min-w-24" onClick={sendCode}>{isRequest ? "인증번호 발송" : "재발송"}</Button>}
          {...register("contact", {
            required: contactPlaceholder,
            validate: (value) => channel !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || "이메일 주소를 확인해주세요.",
          })} error={errors.contact?.message}
        />
        {!isRequest && (
          <VerificationCodeField
            field={register("code", { required: "인증번호를 입력해주세요." })}
            error={errors.code?.message} remaining={remaining}
          />
        )}
      </div>
      {!isPassword && (
        <div className="mt-9 text-center">
          <AuthTextButton onClick={() => onAction({ type: "show-recovery", kind: "reset-password" })}>비밀번호 찾기</AuthTextButton>
        </div>
      )}
      <AuthActions>
        <Button type="submit" size="lg" disabled={isRequest || expired}>확인</Button>
      </AuthActions>
    </form>
  );
}

function ResetPassword({ accountId, onAction }: { accountId: string; onAction: AuthActionHandler }) {
  const { register, handleSubmit, getValues, formState: { errors, isValid } } = useForm<{ password: string; confirmation: string }>({ mode: "onChange" });
  return (
    <form className="flex flex-1 flex-col" noValidate onSubmit={handleSubmit(({ password }) => onAction({ type: "reset-password", password }))}>
      <AuthHeading className="mt-5 leading-[1.3] font-normal">
        <strong>{accountId}</strong><br />새 비밀번호를 입력해주세요.
      </AuthHeading>
      <div className="mt-9">
        <PasswordPair
          password={register("password", passwordRules)}
          confirmation={register("confirmation", { validate: (value) => value === getValues("password") || "새 비밀번호와 비밀번호 확인이 일치하지 않습니다." })}
          errors={{ password: errors.password?.message, confirmation: errors.confirmation?.message }}
          labels={["새 비밀번호", "새 비밀번호 확인"]}
          help="아이디와 같은 문자열, 현재 사용 중인 비밀번호는 사용할 수 없어요."
        />
      </div>
      <AuthActions>
        <Button type="submit" size="lg" disabled={!isValid}>확인</Button>
      </AuthActions>
    </form>
  );
}

export function RecoveryScreen({ view, onAction }: {
  view: Extract<AuthView, { screen: "recovery" }>;
  onAction: AuthActionHandler;
}) {
  const initialChannel = view.channel ?? "phone";
  const [channel, setChannel] = useState<Channel>(initialChannel);
  const verification = channel === initialChannel ? view.verification : initialRequest;
  let content;
  switch (verification.step) {
    case "found":
    case "complete":
      content = <RecoveryResult accounts={verification.step === "found" ? verification.accounts : undefined} onAction={onAction} />;
      break;
    case "reset":
      content = <ResetPassword accountId={verification.accountId} onAction={onAction} />;
      break;
    default:
      content = <RecoveryContactForm key={channel + verification.step} verification={verification} channel={channel} kind={view.kind} onAction={onAction} />;
  }

  // 결과·새 비밀번호·완료 화면은 탭 없이 내용만(Figma C-5, D-3, D-5).
  const tabbed = verification.step === "request" || verification.step === "verify" || verification.step === "expired";
  return (
    <div className="flex flex-1 flex-col pt-5">
      {tabbed ? <AuthTabs label="인증 방법" options={channels} value={channel} onChange={setChannel}>{content}</AuthTabs> : content}
    </div>
  );
}
