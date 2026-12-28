"use client";

import { useState, type ChangeEvent } from "react";
import { Button } from "@lounge/ui/button";
import { Field } from "@lounge/ui/field";
import { Input } from "@lounge/ui/input";
import { ScreenHeading, SubLayout } from "../../components/layout/sub-layout";

export type CardInfoValues = { number: string[]; expiry: string; cvc: string; password: string };
export type CardInfoErrors = Partial<Record<keyof CardInfoValues, string>>;
const empty: CardInfoValues = { number: ["", "", "", ""], expiry: "", cvc: "", password: "" };
const digits = (event: ChangeEvent<HTMLInputElement>, length: number) => event.currentTarget.value.replace(/\D/g, "").slice(0, length);

/**
 * 카드 정보 확인·입력(E-1~E-4). scannedNumber가 있으면 스캔한 카드번호를 요약으로 보여 주고 나머지만 받습니다.
 * CVC·비밀번호 앞 2자리는 화면 밖에 저장하지 않습니다. 보안 키패드 연동 전이라 일반 숫자 입력입니다(TBD).
 */
export function CardInfoScreen({ issuerName, scannedNumber, defaultValues, errors = {}, onBack, onScan, onChangeIssuer, onSubmit, className }: {
  issuerName: string;
  scannedNumber?: string;
  defaultValues?: Partial<CardInfoValues>;
  errors?: CardInfoErrors;
  onBack?: () => void;
  onScan?: () => void;
  /** 카드번호 오류가 카드사 불일치일 때 '카드사 다시 선택'을 보여 줍니다. */
  onChangeIssuer?: () => void;
  onSubmit?: (values: CardInfoValues) => void;
  className?: string;
}) {
  const [values, setValues] = useState<CardInfoValues>({ ...empty, ...defaultValues });
  const set = <K extends keyof CardInfoValues>(key: K, value: CardInfoValues[K]) => setValues((current) => ({ ...current, [key]: value }));
  const complete = (Boolean(scannedNumber) || values.number.every((part) => part.length === 4)) && values.expiry.length === 5 && values.cvc.length === 3 && values.password.length === 2;
  return (
    <SubLayout
      className={className}
      title="제휴카드 등록"
      onBack={onBack ?? (() => {})}
      action={!scannedNumber && onScan && <Button variant="link" size="xs" className="underline underline-offset-4" onClick={onScan}>스캔으로 입력</Button>}
      footer={<Button size="lg" disabled={!complete || Object.keys(errors).length > 0} onClick={() => onSubmit?.(values)}>카드 정보 확인</Button>}
    >
      <ScreenHeading
        size="lg"
        title={scannedNumber ? "스캔한 카드 정보를 확인해주세요" : "카드 정보를 입력해주세요"}
        description={scannedNumber ? "카드번호·유효기간은 스캔한 값으로 채웠어요." : `본인 명의 ${issuerName}만 등록할 수 있어요.`}
      />
      <div className="mt-4 grid gap-4">
        {scannedNumber ? (
          <div className="flex items-center justify-between gap-2 rounded-md bg-sidebar p-3 leading-normal">
            <p className="min-w-0"><span className="block text-xs text-bottom-menu-foreground">{issuerName}</span><strong className="text-base tabular-nums">{scannedNumber}</strong></p>
            <Button variant="outline" size="sm" onClick={onScan}>다시 스캔</Button>
          </div>
        ) : (
          <fieldset aria-describedby={errors.number && "card-number-error"} className="min-w-0">
            <legend className="mb-2 text-sm leading-normal font-medium">카드번호 <span aria-hidden className="text-destructive">*</span></legend>
            <div className="grid grid-cols-4 gap-2">
              {values.number.map((part, index) => (
                <Input key={index} aria-label={`카드번호 ${index + 1}번째 4자리`} inputMode="numeric" autoComplete={index === 0 ? "cc-number" : "off"} placeholder="0000"
                  value={part} aria-invalid={Boolean(errors.number) || undefined} data-filled={part ? "" : undefined} className="tabular-nums"
                  onChange={(event) => set("number", values.number.map((old, i) => (i === index ? digits(event, 4) : old)))} />
              ))}
            </div>
            {errors.number && <p id="card-number-error" role="alert" className="mt-1 text-xs leading-normal text-destructive">{errors.number}</p>}
            {errors.number && onChangeIssuer && <Button variant="link" size="xs" className="float-right underline underline-offset-4" onClick={onChangeIssuer}>카드사 다시 선택</Button>}
          </fieldset>
        )}
        <div className="grid grid-cols-2 items-start gap-x-2 gap-y-4">
          <Field label="유효기간" required placeholder="MM/YY" inputMode="numeric" autoComplete="cc-exp" value={values.expiry} error={errors.expiry}
            onChange={(event) => { const raw = digits(event as ChangeEvent<HTMLInputElement>, 4); set("expiry", raw.length > 2 ? `${raw.slice(0, 2)}/${raw.slice(2)}` : raw); }} />
          <Field label="CVC" required type="password" placeholder="뒷면 3자리" inputMode="numeric" autoComplete="off" value={values.cvc} error={errors.cvc}
            onChange={(event) => set("cvc", digits(event as ChangeEvent<HTMLInputElement>, 3))} />
          <Field label="비밀번호 앞 2자리" required type="password" inputMode="numeric" autoComplete="off" value={values.password} error={errors.password}
            onChange={(event) => set("password", digits(event as ChangeEvent<HTMLInputElement>, 2))} />
        </div>
        <p className="text-xs leading-normal text-muted-foreground">CVC·비밀번호는 카드 확인에만 쓰이고 저장되지 않아요.</p>
      </div>
    </SubLayout>
  );
}
