"use client";

import { LoungeIcon } from "@lounge/ui/icon";
import { useForm } from "react-hook-form";
import { Button } from "@lounge/ui/button";
import { AuthField, PasswordPair, passwordRules } from "./auth-fields";
import { AuthActions, PasswordLoginOption, AuthHeading } from "./auth-layout";
import { SocialButtons, allProviders, internationalProviders } from "./social-buttons";
import type { AuthActionHandler, MemberType } from "./auth.types";
import styles from "./signup-entry.module.css";

const memberTypes = [
  { member: "domestic", icon: "member-adult", tile: styles.adult, label: "내국인", text: "더 라운지는 1인 1계정 원칙에 따라 본인 확인이 필요합니다." },
  { member: "foreign", icon: "member-foreign", tile: styles.foreign, label: "Sign up as a foreigner", text: "이름, 이메일, 여권정보 등록 후 이용 가능합니다." },
  { member: "child", icon: "member-child", tile: styles.child, label: "만 14세 미만 어린이", text: "부모님 또는 법에서 지정하는 보호자와 함께 진행해주세요." },
] as const;

export function MemberTypeScreen({ onAction }: { onAction: AuthActionHandler }) {
  return (
    <div className="flex flex-col gap-9 py-5">
      <AuthHeading>회원 유형을 선택해주세요.</AuthHeading>
      <ul className="flex flex-col divide-y divide-dashed divide-border">
        {memberTypes.map(({ member, icon, label, text, tile }) => (
          <li key={member} className="py-7 first:pt-0 last:pb-0">
            <button type="button" className="flex w-full items-start gap-5 rounded-sm text-left focus-visible:outline-2 focus-visible:outline-ring" onClick={() => onAction({ type: "select-member", member })}>
              <span className={"grid size-[4.4375rem] shrink-0 place-items-center rounded-sm " + tile}>
                <LoungeIcon name={icon} size={24} />
              </span>
              <span className="flex min-w-0 flex-col gap-2">
                <strong>{label}</strong>
                <span className="text-sm text-muted-foreground">{text}</span>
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
      <AuthHeading className={member === "foreign" ? "text-left" : undefined}>가입 방법을 선택해주세요.</AuthHeading>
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

export function SignupCredentials({ member, accountId, onAction }: {
  member: MemberType;
  accountId?: string;
  onAction: AuthActionHandler;
}) {
  const { register, getValues, trigger, handleSubmit, formState: { errors, isValid } } = useForm<Credentials>({
    defaultValues: { accountId: accountId ?? "", password: "", confirmation: "" },
    mode: "onChange",
  });

  async function checkAccount() {
    if (await trigger("accountId")) onAction({ type: "check-account-id", member, accountId: getValues("accountId") });
  }

  return (
    <form className="flex flex-1 flex-col pt-5" noValidate onSubmit={handleSubmit((fields) => onAction({
      type: "set-credentials", member, accountId: fields.accountId, password: fields.password,
    }))}>
      <AuthHeading>ID/PW설정하기</AuthHeading>
      <div className={member === "foreign" ? "mt-9 flex flex-col gap-7" : "mt-9 flex flex-col gap-9"}>
        <AuthField label="아이디" type="email" autoComplete="username" placeholder="이메일을 입력해주세요."
          help="자주 이용하는 이메일 주소를 입력해주세요."
          action={<Button type="button" variant="secondary" onClick={checkAccount}>중복체크</Button>}
          {...register("accountId", {
            required: "이메일을 입력해주세요.",
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "이메일 주소를 확인해주세요." },
          })}
          error={errors.accountId?.message}
        />
        <PasswordPair
          className={member === "foreign" ? "gap-7" : "gap-9"}
          password={register("password", { ...passwordRules, deps: "confirmation" })}
          confirmation={register("confirmation", {
            required: "비밀번호를 다시 입력해주세요.",
            validate: (value) => value === getValues("password") || "비밀번호가 일치하지 않습니다.",
          })}
          errors={{ password: errors.password?.message, confirmation: errors.confirmation?.message }}
        />
      </div>
      <AuthActions><Button type="submit" size="lg" disabled={!isValid}>확인</Button></AuthActions>
    </form>
  );
}

export function ExistingAccount({ joinedAt, maskedId, onAction }: {
  joinedAt?: string;
  maskedId: string;
  onAction: AuthActionHandler;
}) {
  return (
    <div className="flex flex-col gap-9 py-5">
      <AuthHeading>이미 가입하신 회원입니다.</AuthHeading>
      <dl className="flex flex-col rounded-md bg-secondary p-5 text-sm leading-[1.4375rem]">
        {joinedAt && <div className="flex gap-1"><dt>가입일</dt><dd>: <strong>{joinedAt}</strong></dd></div>}
        <div className="flex gap-1"><dt>아이디</dt><dd>: <strong className="break-all">{maskedId}</strong></dd></div>
      </dl>
      <div className="flex flex-col gap-3">
        <Button type="button" onClick={() => onAction({ type: "back-to-login" })}>로그인하러가기</Button>
        <Button type="button" variant="secondary" onClick={() => onAction({ type: "show-recovery", kind: "reset-password" })}>비밀번호 찾기 &gt;</Button>
      </div>
    </div>
  );
}
