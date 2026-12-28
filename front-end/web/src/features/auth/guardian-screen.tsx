"use client";

import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@lounge/ui/button";
import { AuthCheck, AuthField } from "./auth-fields";
import { AuthActions, AuthHeading } from "./auth-layout";
import { AuthSheet } from "./auth-sheet";
import type { AuthActionHandler, AuthView, MonthlyLimit } from "./auth.types";

const limits = [
  { value: 100000, label: "10만원" },
  { value: 150000, label: "15만원" },
  { value: 200000, label: "20만원" },
] as const;

export function GuardianScreen({ view, onAction }: {
  view: Extract<AuthView, { screen: "guardian" }>;
  onAction: AuthActionHandler;
}) {
  const limitId = useId();
  const [limit, setLimit] = useState<MonthlyLimit>(100000);
  const [consentOpen, setConsentOpen] = useState(view.consentOpen ?? false);
  const [consent, setConsent] = useState(view.consentChecked ?? false);
  const [collect, setCollect] = useState(false);
  const { register, handleSubmit, getValues, formState: { errors, isDirty, isValid } } = useForm<{ email: string }>({
    defaultValues: { email: view.email ?? "" },
    mode: "onChange",
  });

  return (
    <>
      <form className="flex flex-1 flex-col gap-9 pt-5" noValidate onSubmit={handleSubmit(() => { setConsent(false); setCollect(false); setConsentOpen(true); })}>
        <AuthHeading>보호자(법정 대리인)가 입력해주세요.</AuthHeading>
        <div className="flex flex-col gap-4">
        <h3 className="font-bold">보호자결제동의</h3>
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-sm leading-normal font-medium">월 최대 결제 금액 선택 <span aria-hidden className="text-destructive">*</span></legend>
          <div className="grid grid-cols-3 gap-2">
            {limits.map(({ value, label }) => (
              <label key={value} htmlFor={limitId + "-" + value} className="relative cursor-pointer">
                <input id={limitId + "-" + value} type="radio" name="monthlyLimit" value={value} checked={limit === value} onChange={() => setLimit(value)} className="peer sr-only" />
                {/* 공통 Button 보조형(Third): 선택된 금액은 Hover/Active 상태(회색 배경). */}
                <span className="grid h-10 place-items-center rounded-sm border border-border text-sm font-medium transition-colors hover:bg-muted peer-checked:border-muted peer-checked:bg-muted peer-focus-visible:ring-(length:--focus-ring-width) peer-focus-visible:ring-(--focus-ring-color)">{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <AuthField label="보호자 이메일 주소 입력" requiredMark type="email" autoComplete="email" placeholder="이메일 주소를 입력해주세요."
          {...register("email", {
            required: "보호자 이메일 주소를 입력해주세요.",
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "이메일 주소를 확인해주세요." },
          })} error={errors.email?.message}
        />
        </div>
        <div className="flex flex-col gap-5 border-t border-border pt-9 text-sm">
          <h3 className="font-medium">확인해주세요!</h3>
          <ul className="list-disc space-y-3 pl-5 text-muted-foreground marker:text-[0.625rem]">
            <li>입력하신 이메일 주소로 만14세 미만 회원님의 결제 내역을 보내드립니다.</li>
            <li>결제한도 변경 및 보호자 등의 철회를 원하시는 경우 고객센터로 문의 부탁드립니다.</li>
          </ul>
        </div>
        <AuthActions className="pt-0">
          <Button type="submit" size="lg" disabled={!isDirty || !isValid}>다음</Button>
        </AuthActions>
      </form>
      <AuthSheet open={consentOpen} title="보호자(법정 대리인) 동의" onDismiss={() => setConsentOpen(false)}>
        <div className="flex flex-col gap-5">
          <AuthCheck label="만 14세 미만 회원이 ‘더라운지’가 제공하는 무료 및 유료 서비스 이용에 동의합니다. 보호자 본인확인 성공 시 인증 기관의 제공정보를 자동 수집합니다." checked={consent} onChange={setConsent} className="py-0" />
          <AuthCheck label="보호자 인증을 위해 개인정보를 수집 및 이용하는 것에 동의합니다. (수집정보 : 실명, 생년월일, 휴대폰 번호)" checked={collect} onChange={setCollect} className="py-0" />
        </div>
        <AuthActions className="pt-0">
          <Button type="button" variant="secondary" size="lg" onClick={() => setConsentOpen(false)}>닫기</Button>
          <Button type="button" size="lg" disabled={!consent || !collect} onClick={() => onAction({ type: "guardian-consent", email: getValues("email"), monthlyLimit: limit })}>
            보호자 본인확인
          </Button>
        </AuthActions>
      </AuthSheet>
    </>
  );
}
