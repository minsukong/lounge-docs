"use client";

import { LoungeIcon } from "@lounge/ui/icon";
import { useForm } from "react-hook-form";
import { Button } from "@lounge/ui/button";
import { AuthField, PasswordPair, passwordRules } from "./auth-fields";
import { AuthActions, PasswordLoginOption, AuthHeading } from "./auth-layout";
import { SocialButtons, allProviders, internationalProviders } from "./social-buttons";
import type { AuthActionHandler, MemberType, SocialProvider } from "./auth.types";
import { AuthMethodIcon } from "./auth-method-icon";
import { ExistingMemberIllustration } from "./auth-illustrations";

const memberTypes = [
  { member: "domestic", icon: "user-round", label: "내국인", text: "대한민국 국민" },
  { member: "foreign", icon: "globe", label: "Sign up as a foreigner", text: "이름, 이메일, 여권정보 등록 후 이용 가능합니다." },
  { member: "child", icon: "users-round", label: "만 14세 미만 어린이", text: "부모님 또는 법에서 지정하는 보호자와 함께 진행해주세요." },
] as const;

// Figma E-1: 테두리 카드(연보라 아이콘 상자 + 제목·설명). 누르거나 선택된 카드는 연보라 배경 + 진한 테두리.
export function MemberTypeScreen({ selected, onAction }: { selected?: MemberType; onAction: AuthActionHandler }) {
  return (
    <div className="flex flex-col gap-9 py-5">
      <div className="flex flex-col gap-2 text-center">
        <AuthHeading>회원 유형을 선택해주세요</AuthHeading>
        <p className="text-sm leading-normal text-muted-foreground">더 라운지는 1인 1계정 원칙에 따라 본인확인이 필요합니다.</p>
      </div>
      <ul className="flex flex-col gap-2">
        {memberTypes.map(({ member, icon, label, text }) => (
          <li key={member}>
            <button
              type="button"
              aria-pressed={selected === member}
              className="pressable flex w-full items-center gap-5 rounded-md border border-border p-5 text-left transition-colors outline-none hover:bg-primary-hover focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) aria-pressed:border-foreground aria-pressed:bg-primary-hover"
              onClick={() => onAction({ type: "select-member", member })}
            >
              <span className="grid size-[4.4375rem] shrink-0 place-items-center rounded-sm bg-primary-hover">
                <LoungeIcon name={icon} size={30} />
              </span>
              <span className="flex min-w-0 flex-col gap-2">
                <strong className="leading-normal">{label}</strong>
                <span className="text-sm leading-normal text-muted-foreground">{text}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SignupMethod({ member, onAction }: { member: MemberType; onAction: AuthActionHandler }) {
  return (
    <div className="flex flex-col gap-9 py-5">
      <AuthHeading>가입 방법을 선택해주세요.</AuthHeading>
      <SocialButtons
        providers={member === "foreign" ? internationalProviders : allProviders}
        intent="signup"
        onSelect={(provider) => onAction({ type: "social", intent: "signup", member, provider })}
      />
      <PasswordLoginOption onClick={() => onAction({ type: "select-password", member })} />
    </div>
  );
}

type Credentials = { accountId: string; password: string; confirmation: string };

export function SignupCredentials({ member, accountId, accountIdError, onAction }: {
  member: MemberType;
  accountId?: string;
  /** 중복체크 결과 등 서버에서 받은 아이디 오류(예: 이미 사용 중인 아이디입니다.). */
  accountIdError?: string;
  onAction: AuthActionHandler;
}) {
  const { register, getValues, trigger, handleSubmit, formState: { errors, isValid } } = useForm<Credentials>({
    defaultValues: { accountId: accountId ?? "", password: "", confirmation: "" },
    mode: "onChange",
    errors: accountIdError ? { accountId: { type: "server", message: accountIdError } } : undefined,
  });

  async function checkAccount() {
    if (await trigger("accountId")) onAction({ type: "check-account-id", member, accountId: getValues("accountId") });
  }

  return (
    <form className="flex flex-1 flex-col pt-5" noValidate onSubmit={handleSubmit((fields) => onAction({
      type: "set-credentials", member, accountId: fields.accountId, password: fields.password,
    }))}>
      <AuthHeading>ID/PW설정하기</AuthHeading>
      <div className="mt-9 flex flex-col gap-4">
        <AuthField label="아이디" requiredMark type="email" autoComplete="username" placeholder="이메일을 입력해주세요."
          help="자주 이용하는 이메일 주소를 입력해주세요."
          action={<Button type="button" variant="secondary" className="min-w-24" onClick={checkAccount}>중복체크</Button>}
          {...register("accountId", {
            required: "이메일을 입력해주세요.",
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "이메일 주소를 확인해주세요." },
          })}
          error={errors.accountId?.message}
        />
        <PasswordPair
          password={register("password", { ...passwordRules, deps: "confirmation" })}
          confirmation={register("confirmation", {
            required: "비밀번호를 다시 입력해주세요.",
            validate: (value) => value === getValues("password") || "비밀번호와 비밀번호 확인이 일치하지 않습니다.",
          })}
          errors={{ password: errors.password?.message, confirmation: errors.confirmation?.message }}
        />
      </div>
      <AuthActions><Button type="submit" size="lg" disabled={!isValid}>다음</Button></AuthActions>
    </form>
  );
}

export function ExistingAccount({ joinedAt, maskedId, provider, onAction }: {
  joinedAt?: string;
  maskedId: string;
  provider?: SocialProvider;
  onAction: AuthActionHandler;
}) {
  return (
    <div className="flex flex-1 flex-col justify-center gap-9 py-5">
      <div className="flex flex-col items-center gap-5">
        <ExistingMemberIllustration className="text-foreground" />
        <AuthHeading>이미 가입하신 회원입니다.</AuthHeading>
      </div>
      <dl className="flex flex-col gap-2 rounded-md border border-border p-5 text-sm leading-normal">
        {joinedAt && <div className="flex gap-2"><dt className="text-muted-foreground">가입일</dt><dd className="flex gap-2"><span aria-hidden className="text-muted-foreground">:</span><span className="font-medium">{joinedAt}</span></dd></div>}
        <div className="flex gap-2"><dt className="text-muted-foreground">아이디</dt><dd className="flex min-w-0 items-center gap-2"><span aria-hidden className="text-muted-foreground">:</span><span className="font-medium break-all">{maskedId}</span>{provider && <AuthMethodIcon method={provider} compact />}</dd></div>
      </dl>
      <div className="flex flex-col gap-2">
        <Button type="button" onClick={() => onAction({ type: "back-to-login" })}>로그인하러 가기</Button>
        <Button type="button" variant="secondary" onClick={() => onAction({ type: "show-recovery", kind: "reset-password" })}>비밀번호 찾기 <LoungeIcon name="chevron-right" className="size-4" aria-hidden /></Button>
      </div>
    </div>
  );
}
