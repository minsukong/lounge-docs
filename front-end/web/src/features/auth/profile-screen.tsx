"use client";

import { useId } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@lounge/ui/button";
import { cn } from "@lounge/ui/utils";
import { AuthField } from "./auth-fields";
import { AuthActions, AuthHeading } from "./auth-layout";
import { VerificationCodeField } from "./verification-code";
import type { AuthActionHandler, AuthView, ProfileDetails } from "./auth.types";

type Detail = { label: string; value?: string };

// Figma: 내국인(SNS 포함) 인증 정보만 행 사이 점선이 있고, 보호자·어린이·외국인 정보는 위아래 실선만 있다.
function ProfileDetailsList({ rows, dividers = false, bordered = true }: { rows: Detail[]; dividers?: boolean; bordered?: boolean }) {
  const visibleRows = rows.filter(({ value }) => value);
  if (!visibleRows.length) return null;
  return (
    <dl className={cn("text-sm", bordered && "border-y border-border", dividers && "divide-y divide-dashed divide-border")}>
      {visibleRows.map(({ label, value }) => (
        <div className="flex gap-2 py-2.5" key={label}>
          <dt className="shrink-0">{label}</dt><dd className="min-w-0 break-all">: <strong className="ml-1">{value}</strong></dd>
        </div>
      ))}
    </dl>
  );
}

function ProfileEmail({ initialEmail, verifiedEmail, onAction, child }: {
  child: boolean;
  initialEmail?: string;
  verifiedEmail?: string;
  onAction: AuthActionHandler;
}) {
  const { register, getValues, trigger, handleSubmit, formState: { errors } } = useForm<{ email: string; code: string }>({
    defaultValues: { email: verifiedEmail ?? initialEmail ?? "", code: "" },
  });

  async function sendCode() {
    if (!await trigger("email")) return;
    const destination = { accountId: "", name: "", contact: getValues("email") };
    onAction({ type: "send-code", purpose: "profile-email", channel: "email", destination });
  }

  return (
    <form className={child ? "flex flex-col gap-9" : "flex flex-col gap-7"} noValidate onSubmit={handleSubmit(({ email, code }) => onAction({
      type: "confirm-code", purpose: "profile-email", channel: "email", destination: { accountId: "", name: "", contact: email }, code,
    }))}>
      <AuthField label="이메일" type="email" autoComplete="email" readOnly={Boolean(verifiedEmail)} placeholder="이메일을 입력하세요."
        help="자주 이용하는 이메일 주소를 입력해주세요." error={errors.email?.message}
        action={<Button variant="secondary" type="button" onClick={sendCode} disabled={Boolean(verifiedEmail)}>인증번호 발송</Button>}
        {...register("email", {
          required: "이메일을 입력하세요.",
          pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "이메일 주소를 확인해주세요." },
        })}
      />
      {!verifiedEmail && <VerificationCodeField field={register("code", { required: "인증번호를 입력하세요." })} error={errors.code?.message} />}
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
    defaultValues: { name: "", passportName: "" },
    mode: "onChange",
  });
  const guardian = details?.guardian;
  const accountRows: Detail[] = [
    { label: "아이디", value: details?.accountId },
    ...(member === "domestic" ? identityRows(details) : []),
  ];

  return (
    <div className="flex flex-1 flex-col gap-7 pt-5">
      <AuthHeading>
        {member === "foreign" ? <>정보 확인 및<br />추가정보를 입력해주세요.</> : <>인증 정보 확인 및<br />추가 정보를 입력해주세요.</>}
      </AuthHeading>
      <div className="mt-2 flex flex-col gap-7">
        {guardian && (
          <section className="flex flex-col gap-3">
            <h3 className="text-sm leading-normal font-medium">보호자 정보</h3>
            <ProfileDetailsList rows={[
              { label: "이름", value: guardian.name },
              { label: "연락처", value: guardian.phone },
              { label: "이메일", value: guardian.email },
            ]} />
          </section>
        )}
        {member === "child" && <h3 className="-mb-4 text-sm leading-normal font-medium">어린이 정보</h3>}
        {member === "domestic" ? <ProfileDetailsList rows={accountRows} dividers /> : (
          <div className="border-y border-border">
            <ProfileDetailsList rows={accountRows} bordered={false} />
            <AuthField label="이름 :" inlineLabel placeholder="이름을 입력하세요." autoComplete="name" form={detailsForm}
              className="py-1"
              {...register("name", { required: "이름을 입력하세요." })} error={errors.name?.message}
            />
          </div>
        )}
      </div>
      <h3 className={member === "child" ? "mb-2 text-base font-bold" : "text-base font-bold"}>회원정보 추가 입력</h3>
      <ProfileEmail child={member === "child"} initialEmail={guardian?.email} verifiedEmail={verifiedEmail} onAction={onAction} />
      <form id={detailsForm} className={member === "child" ? "mt-2" : undefined} noValidate onSubmit={handleSubmit(({ name, passportName }) => {
        if (verifiedEmail) onAction({ type: "update-profile", member, name: member === "domestic" ? undefined : name, passportName });
      })}>
        <AuthField label="영문이름" placeholder="영문이름" help="여권 이름과 같아야 공항라운지 이용이 가능합니다."
          {...register("passportName", { required: "영문이름을 입력해주세요." })} error={errors.passportName?.message}
        />
      </form>
      <AuthActions className="pt-2">
        <Button type="submit" form={detailsForm} disabled={!isValid || !verifiedEmail}>다음</Button>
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
