"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@lounge/ui/button";
import { AuthField, PasswordPair, passwordRules } from "./auth-fields";
import { AuthActions, AuthTabs, AuthTextButton } from "./auth-layout";
import { RecoveryResult } from "./recovery-result";
import { useCountdown, VerificationCodeField } from "./verification-code";
import type { AuthActionHandler, AuthView, Channel, ContactFields, RecoveryKind, VerificationView } from "./auth.types";

const channels = [
  { value: "phone", label: "휴대폰 번호" },
  { value: "email", label: "이메일 주소" },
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
  const remaining = useCountdown(isRequest ? undefined : verification.remainingSeconds);
  const { register, handleSubmit, formState: { errors } } = useForm<Fields>({
    defaultValues: {
      accountId: values?.accountId ?? "",
      name: values?.name ?? "",
      contact: values?.contact ?? "",
      code: isRequest ? "" : (verification.code ?? ""),
    },
  });
  const [intro, description] = !isPassword ? instructions.phone : channel === "email" ? instructions.email : instructions.password;
  const channelLabel = channel === "phone" ? "휴대폰 번호" : "이메일 주소";
  const contactPlaceholder = channel === "phone" ? "휴대폰 번호를 입력해주세요." : "이메일 주소를 입력해주세요.";

  function sendCode(destination: ContactFields) {
    onAction({ type: "send-code", purpose: kind, channel, destination });
  }

  const stacked = isRequest && (verification.stacked ?? channel === "email");
  const compact = isPassword && channel === "email" && verification.step === "verify";
  const contactAction = isRequest && !stacked ? <Button type="submit" variant="secondary">인증번호 발송</Button> : undefined;
  return (
    <>
      <p className="pt-5 text-center font-bold">{intro}<br className="hidden min-[21.875rem]:block" />{" "}{description}</p>
      <form className={compact ? "mt-7 flex flex-col gap-2" : "mt-9 flex flex-col gap-2"} noValidate onSubmit={handleSubmit(({ code, ...destination }) => {
        if (isRequest) sendCode(destination);
        else if (remaining !== 0) onAction({ type: "confirm-code", purpose: kind, channel, code, destination });
      })}>
        {isPassword && (
          <AuthField label="아이디" hideLabel placeholder="아이디를 입력해주세요." autoComplete="username" readOnly={!isRequest}
            {...register("accountId", { required: "아이디를 입력해주세요." })} error={errors.accountId?.message}
          />
        )}
        <AuthField label="이름" hideLabel placeholder="이름을 입력해주세요." autoComplete="name" readOnly={!isRequest}
          {...register("name", { required: "이름을 입력해주세요." })} error={errors.name?.message}
        />
        <AuthField label={channelLabel} hideLabel placeholder={contactPlaceholder}
          type={channel === "email" ? "email" : "tel"} autoComplete={channel === "email" ? "email" : "tel"}
          readOnly={!isRequest} action={contactAction}
          {...register("contact", {
            required: contactPlaceholder,
            validate: (value) => channel !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || "이메일 주소를 확인해주세요.",
          })} error={errors.contact?.message}
        />
        {stacked && <Button type="submit" variant="secondary">인증번호 발송</Button>}
        {!isRequest && (
          <VerificationCodeField
            field={register("code", { required: "인증번호를 입력해주세요." })}
            error={errors.code?.message} remaining={remaining} hideLabel
            onResend={() => sendCode(verification.destination)}
          />
        )}
      </form>
      {(!isPassword || channel === "phone") && (
        <div className="mt-9 text-center">
          <AuthTextButton onClick={() => onAction({ type: "show-recovery", kind: "reset-password" })}>비밀번호 찾기</AuthTextButton>
        </div>
      )}
      <AuthActions>
        <Button type="button" variant="secondary" size="lg" onClick={() => onAction({ type: "cancel" })}>취소</Button>
        <Button type="button" size="lg" disabled>확인</Button>
      </AuthActions>
    </>
  );
}

function ResetPassword({ accountId, channel, onAction }: { accountId: string; channel: Channel; onAction: AuthActionHandler }) {
  const { register, handleSubmit, getValues, formState: { errors } } = useForm<{ password: string; confirmation: string }>();
  return (
    <form className="flex flex-1 flex-col" noValidate onSubmit={handleSubmit(({ password }) => onAction({ type: "reset-password", password }))}>
      <div className="mt-5 text-center leading-[1.625rem]">
        <p className="font-bold">{accountId}</p>
        <p>새 비밀번호를 입력해주세요.</p>
      </div>
      <div className={channel === "email" ? "mt-7" : "mt-9"}>
        <PasswordPair
          password={register("password", passwordRules)}
          confirmation={register("confirmation", { validate: (value) => value === getValues("password") || "비밀번호가 일치하지 않습니다." })}
          errors={{ password: errors.password?.message, confirmation: errors.confirmation?.message }}
          hideLabel
        />
      </div>
      <AuthActions>
        <Button type="button" variant="secondary" size="lg" onClick={() => onAction({ type: "cancel" })}>취소</Button>
        <Button type="submit" size="lg">확인</Button>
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
      content = <ResetPassword channel={channel} accountId={verification.accountId} onAction={onAction} />;
      break;
    default:
      content = <RecoveryContactForm key={channel + verification.step} verification={verification} channel={channel} kind={view.kind} onAction={onAction} />;
  }

  return (
    <div className="flex flex-1 flex-col pt-5">
      <AuthTabs label="인증 방법" options={channels} value={channel} onChange={setChannel}>{content}</AuthTabs>
    </div>
  );
}
