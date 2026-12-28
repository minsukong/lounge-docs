"use client";

import { useId, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@lounge/ui/button";
import { AuthField } from "./auth-fields";
import { AuthActions, AuthHeading } from "./auth-layout";
import { useCountdown } from "@lounge/ui/use-countdown";
import { VerificationCodeField } from "./verification-code";
import type { AuthActionHandler, AuthView, ProfileDetails } from "./auth.types";

type Detail = { label: string; value?: ReactNode };

// Figma E-8·F-2·F-6: 인증 정보는 테두리 카드(회색 라벨 : 값) 한 장. 행 사이 선 없음.
function ProfileDetailsCard({ rows }: { rows: Detail[] }) {
  const visibleRows = rows.filter(({ value }) => value);
  if (!visibleRows.length) return null;
  return (
    <dl className="flex flex-col gap-2 rounded-md border border-border p-5 text-sm leading-normal">
      {visibleRows.map(({ label, value }) => (
        <div className="flex gap-2" key={label}>
          <dt className="shrink-0 text-muted-foreground">{label}</dt>
          <span aria-hidden className="text-muted-foreground">:</span>
          <dd className="min-w-0 font-medium break-all">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function ProfileEmail({ initialEmail, verifiedEmail, codeSent, remaining, onAction }: {
  initialEmail?: string;
  verifiedEmail?: string;
  codeSent?: boolean;
  remaining?: number;
  onAction: AuthActionHandler;
}) {
  const { register, getValues, trigger, handleSubmit, formState: { errors } } = useForm<{ email: string; code: string }>({
    defaultValues: { email: verifiedEmail ?? initialEmail ?? "", code: "" },
  });
  const countdown = useCountdown(codeSent && !verifiedEmail ? remaining : undefined);

  async function sendCode() {
    if (!await trigger("email")) return;
    const destination = { accountId: "", name: "", contact: getValues("email") };
    onAction({ type: "send-code", purpose: "profile-email", channel: "email", destination });
  }

  return (
    <form className="flex flex-col gap-4" noValidate onSubmit={handleSubmit(({ email, code }) => onAction({
      type: "confirm-code", purpose: "profile-email", channel: "email", destination: { accountId: "", name: "", contact: email }, code,
    }))}>
      <AuthField label="이메일" requiredMark type="email" autoComplete="email" readOnly={Boolean(verifiedEmail)} placeholder="이메일 주소를 입력해주세요."
        help="자주 이용하는 이메일 주소를 입력해주세요." error={errors.email?.message}
        action={<Button variant="secondary" type="button" className="min-w-24" onClick={sendCode} disabled={Boolean(verifiedEmail)}>{codeSent ? "재발송" : "인증번호 발송"}</Button>}
        {...register("email", {
          required: "이메일을 입력해주세요.",
          pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "이메일 주소를 확인해주세요." },
        })}
      />
      {codeSent && !verifiedEmail && (
        <VerificationCodeField field={register("code", { required: "인증번호를 입력해주세요." })} error={errors.code?.message} remaining={countdown} confirm />
      )}
      {verifiedEmail && <p role="status" className="text-sm text-primary">이메일 인증 완료</p>}
    </form>
  );
}

export function ProfileScreen({ view, onAction }: {
  view: Extract<AuthView, { screen: "profile" }>;
  onAction: AuthActionHandler;
}) {
  const { member, details, verifiedEmail } = view;
  const detailsForm = useId();
  const { register, handleSubmit, formState: { errors, isValid } } = useForm<{ name: string; passportName: string }>({
    defaultValues: { name: "", passportName: view.passportName ?? "" },
    mode: "onChange",
  });
  const guardian = details?.guardian;
  const rows: Detail[] = [
    { label: "아이디", value: details?.accountId },
    ...(member === "domestic" ? identityRows(details) : []),
    ...(guardian ? [{ label: "보호자 정보", value: <>{guardian.name} ({guardian.phone})<br />{guardian.email}</> }] : []),
  ];

  return (
    <div className="flex flex-1 flex-col gap-9 pt-5">
      <AuthHeading>
        {member === "foreign" ? <>정보 확인 및<br />추가정보를 입력해주세요.</> : <>인증 정보 확인 및<br />추가 정보를 입력해주세요.</>}
      </AuthHeading>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <ProfileDetailsCard rows={rows} />
          {member === "domestic" && <p className="text-xs leading-normal text-muted-foreground">본인확인으로 받은 정보는 수정할 수 없어요.</p>}
        </div>
        <form id={detailsForm} className="flex flex-col gap-4" noValidate onSubmit={handleSubmit(({ name, passportName }) => {
          if (verifiedEmail) onAction({ type: "update-profile", member, name: member === "domestic" ? undefined : name, passportName });
        })}>
          {member !== "domestic" && (
            <AuthField label="이름" requiredMark placeholder="이름을 입력하세요." autoComplete="name"
              {...register("name", { required: "이름을 입력하세요." })} error={errors.name?.message}
            />
          )}
          <AuthField label="여권이름" requiredMark placeholder="여권에 적힌 영문 이름을 입력해주세요." help="여권 이름과 같아야 공항라운지 이용이 가능합니다."
            {...register("passportName", { required: "여권이름을 입력해주세요." })} error={errors.passportName?.message}
          />
        </form>
        <ProfileEmail initialEmail={view.email ?? guardian?.email} verifiedEmail={verifiedEmail} codeSent={view.codeSent} remaining={view.remainingSeconds} onAction={onAction} />
      </div>
      <AuthActions className="pt-0">
        <Button type="submit" size="lg" form={detailsForm} disabled={!isValid || !verifiedEmail}>가입완료</Button>
      </AuthActions>
    </div>
  );
}

function identityRows(details: ProfileDetails | undefined): Detail[] {
  return [
    { label: "이름", value: details?.name },
    { label: "성별", value: details?.sex },
    { label: "핸드폰 번호", value: details?.phone },
  ];
}
