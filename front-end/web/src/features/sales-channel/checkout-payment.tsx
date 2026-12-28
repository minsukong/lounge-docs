"use client";

import { useId, useState } from "react";
import { AgreementCheck } from "@lounge/ui/agreement-list";
import { BulletList } from "@lounge/ui/bullet-list";
import { Button } from "@lounge/ui/button";
import { Input } from "@lounge/ui/input";
import { RadioGroup } from "@lounge/ui/radio-group";
import { SalesCard, SalesSection } from "./sales-layout";

/** 카드 번호 확인(앞 8자리 + 마지막 4자리). 세 번째 칸은 가려 둡니다. 인증 방식은 TBD입니다. */
export function CardAuthCard({ onVerify }: { onVerify?: () => void }) {
  const [parts, setParts] = useState(["", "", "", ""]);
  const ready = [0, 1, 3].every((index) => parts[index].length === 4);
  return (
    <SalesCard title="결제 인증">
      <p className="text-center text-sm leading-normal text-primary">카드번호 앞 8자리와<br />마지막 4자리 숫자를 입력해 주세요.</p>
      <div role="group" aria-label="카드번호" className="mt-2 mb-3 grid grid-cols-4 gap-2">
        {parts.map((part, index) => index === 2
          ? <span key={index} role="img" aria-label="가려진 번호 4자리" className="grid h-10 place-items-center rounded-sm border text-sm tracking-widest">••••</span>
          : <Input key={index} aria-label={["첫 번째 4자리", "두 번째 4자리", "", "마지막 4자리"][index]} inputMode="numeric" maxLength={4} value={part} className="px-1 text-center" onChange={(event) => { const next = event.currentTarget.value.replace(/\D/g, "").slice(0, 4); setParts((current) => current.map((item, position) => (position === index ? next : item))); }} />)}
      </div>
      <Button className="w-full" onClick={onVerify} disabled={!ready}>인증하기</Button>
    </SalesCard>
  );
}

const memberMethods = ["간편결제", "국내 신용카드", "휴대폰 결제", { value: "해외 신용카드", label: "해외 신용카드 Credit Card" }];
const guestMethods = ["간편결제", "일반결제", "해외결제", "현대 블루멤버스"];

/**
 * 결제방법. 비회원은 결제 종류를 고른 뒤 '선택'으로 세부 수단을 엽니다. 보이는 결제수단은 채널별 BO 설정에 따릅니다(연동 전).
 * 판매채널에서는 제휴카드 결제와 포인트 사용을 숨깁니다(기획서 SC-ORD-B010000).
 */
export function PaymentMethodCard({ member, promotion = false, onPickDetail }: { member: boolean; /** 운영에서 넣는 결제수단 프로모션 영역 */ promotion?: boolean; onPickDetail?: () => void }) {
  const name = useId();
  const [method, setMethod] = useState("간편결제");
  return (
    <div className="grid min-w-0 gap-0.5">
      <SalesCard title="결제방법">
        {member ? (
          <div className="[&_fieldset]:space-y-3.5"><RadioGroup name={name} label="결제방법" hideLabel options={memberMethods} value={method} onChange={setMethod} /></div>
        ) : (
          <>
            <div className="[&_fieldset]:grid [&_fieldset]:grid-cols-2 [&_fieldset]:gap-3.5 [&_fieldset]:space-y-0"><RadioGroup name={name} label="결제방법" hideLabel options={guestMethods} value={method} onChange={setMethod} /></div>
            <div className="mt-4 flex gap-2"><Input aria-label="선택한 결제수단" readOnly className="read-only:bg-background" /><Button variant="secondary" className="px-2.5" onClick={onPickDetail}>선택</Button></div>
          </>
        )}
      </SalesCard>
      {promotion && <div className="grid min-h-20 place-items-center rounded-md bg-card p-5 text-lg font-bold">결제수단 프로모션 영역</div>}
    </div>
  );
}

/** 비회원 개인정보 수집·이용 동의. 주문서와 1:1 문의가 함께 씁니다. */
export function PrivacyConsent({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <SalesSection title="개인정보 수집 및 이용 동의" divided>
      <div className="rounded-md bg-card p-5 text-sm leading-normal">
        <p className="mb-4 break-keep">고객님께서는 아래 개인정보 제공 동의를 거부할 권리가 있으며, 거부 시 상품 구매 및 결제가 제한됩니다.</p>
        <BulletList className="gap-0" items={["개인정보 수집 항목 : 이름, 휴대폰 번호, 이메일 주소, 신용카드 정보", "개인정보 수집 이용 목적 : 상품 구매(이용권 발송) 및 주문 내역 조회", "개인정보 보유 및 이용기간 : 결제 완료 후 5년. 단, 관계 법령의 규정에 의하여 일정 기간 보존이 필요한 경우에는 해당 기간만큼 보관 후 삭제합니다."]} />
      </div>
      <AgreementCheck className="mt-1" label="동의합니다." checked={checked} onChange={onChange} />
    </SalesSection>
  );
}
