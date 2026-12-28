"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@lounge/ui/button";
import { LoungeIcon } from "@lounge/ui/icon";
import { AuthCheck, AuthField } from "./auth-fields";
import { PasswordLoginOption, AuthHeading, AuthTabs } from "./auth-layout";
import { SocialButtons, allProviders, internationalProviders } from "./social-buttons";
import type { Audience, AuthActionHandler, AuthView } from "./auth.types";

const audienceOptions = [
  { value: "domestic", label: "내국인" },
  { value: "foreign", label: "외국인" },
] as const;

export function LoginPicker({ view, onAction }: {
  view: Extract<AuthView, { screen: "login" }>;
  onAction: AuthActionHandler;
}) {
  const [audience, setAudience] = useState<Audience>(view.audience ?? "domestic");
  const defaultProviders = audience === "domestic" ? allProviders : internationalProviders;
  const providers = audience === (view.audience ?? "domestic") ? (view.providers ?? defaultProviders) : defaultProviders;

  return (
    <div className="flex flex-1 flex-col gap-7 pt-5">
      <AuthHeading>회원 로그인</AuthHeading>
      <AuthTabs label="로그인 유형" options={audienceOptions} value={audience} onChange={setAudience}>
        <div className="flex flex-col gap-11 pt-5 pb-5">
          {/* 생체인증·간편 비밀번호·SNS 버튼은 구분선 없이 8px 간격으로 한 묶음(Figma A-1). */}
          <div className="flex flex-col gap-2">
            <Button type="button" variant="secondary" className="relative" onClick={() => onAction({ type: "biometric", intent: "login" })}>
              <LoungeIcon name="fingerprint" className="absolute left-5 size-4" aria-hidden />
              생체인증
            </Button>
            <Button type="button" variant="secondary" className="relative" onClick={() => onAction({ type: "select-pin" })}>
              <LoungeIcon name="rectangle-ellipsis" className="absolute left-5 size-4" aria-hidden />
              간편 비밀번호
            </Button>
            <SocialButtons
              providers={providers}
              intent="login"
              recent={view.recent}
              onSelect={(provider) => onAction({ type: "social", provider, intent: "login" })}
            />
          </div>
          <div className="flex flex-col gap-11">
            <PasswordLoginOption onClick={() => onAction({ type: "select-password" })} />
            <Button type="button" variant="link" className="mx-auto gap-1 text-base" onClick={() => onAction({ type: "signup" })}>
              회원이 아니시라면, <span className="inline-flex items-center gap-1 text-primary">회원가입 <LoungeIcon name="chevron-right" className="size-4" aria-hidden /></span>
            </Button>
          </div>
        </div>
      </AuthTabs>
    </div>
  );
}

type LoginFields = { accountId: string; password: string };

export function PasswordLogin({ view, onAction }: {
  view: Extract<AuthView, { screen: "password-login" }>;
  onAction: AuthActionHandler;
}) {
  const [rememberId, setRememberId] = useState(view.rememberId ?? false);
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFields>({
    defaultValues: { accountId: view.accountId ?? "", password: "" },
  });

  return (
    <div className="flex flex-1 flex-col justify-center gap-9 py-5">
      <AuthHeading>일반회원으로 로그인</AuthHeading>
      <form className="flex flex-col gap-6" noValidate onSubmit={handleSubmit((fields) => onAction({ type: "login", ...fields, rememberId }))}>
        <AuthField label="이메일" type="email" placeholder="이메일 주소를 입력해주세요." autoComplete="username"
          {...register("accountId", { required: "이메일을 입력해주세요." })} error={errors.accountId?.message}
        />
        <div className="flex flex-col gap-2">
          <AuthField label="비밀번호" password placeholder="비밀번호를 입력해주세요." autoComplete="current-password"
            {...register("password", { required: "비밀번호를 입력해주세요." })} error={errors.password?.message}
          />
          <AuthCheck label="아이디 저장하기" checked={rememberId} onChange={setRememberId} />
        </div>
        <Button type="submit" className="mt-3 w-full">로그인 하기</Button>
      </form>
      <div className="flex flex-wrap items-center justify-between gap-y-2">
        <Button type="button" variant="link" className="px-2 text-base" onClick={() => onAction({ type: "signup" })}>회원가입</Button>
        <span className="hidden h-6 border-r border-border min-[21.25rem]:block" aria-hidden />
        <Button type="button" variant="link" className="px-2 text-base" onClick={() => onAction({ type: "show-recovery", kind: "find-id" })}>아이디 찾기</Button>
        <span className="hidden h-6 border-r border-border min-[21.25rem]:block" aria-hidden />
        <Button type="button" variant="link" className="px-2 text-base" onClick={() => onAction({ type: "show-recovery", kind: "reset-password" })}>비밀번호 찾기</Button>
      </div>
    </div>
  );
}
