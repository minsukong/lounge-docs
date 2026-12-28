"use client";

import { useId, useState } from "react";
import { BulletList } from "@lounge/ui/bullet-list";
import { Button } from "@lounge/ui/button";
import { DescriptionList } from "@lounge/ui/description-list";
import { Label } from "@lounge/ui/label";
import { Textarea } from "@lounge/ui/textarea";
import { ScreenHeading, SubHeaderActions, SubLayout } from "../../components/layout/sub-layout";

const limit = 100;

/** 회원탈퇴(K-1). 보관 기간 문구는 법무 확인 전 시안 그대로입니다. */
export function WithdrawScreen({ defaultReason = "", onBack, onWithdraw, className }: { defaultReason?: string; onBack?: () => void; onWithdraw?: (reason: string) => void; className?: string }) {
  const id = useId();
  const [reason, setReason] = useState(defaultReason);
  return (
    <SubLayout className={className} title="회원탈퇴" onBack={onBack ?? (() => {})} action={<SubHeaderActions />} footer={<Button size="lg" disabled={!reason.trim()} onClick={() => onWithdraw?.(reason.trim())}>동의하고 회원탈퇴하기</Button>}>
      <ScreenHeading title="회원탈퇴 안내" className="mb-2" />
      <BulletList items={["회원 탈퇴 후 최대 1일(24시간) 동안 재가입이 제한됩니다.", "회원 탈퇴 후 30일 이내 재가입 시 신규 가입 혜택이 지급되지 않습니다.", "회원 탈퇴 시 보유한 쿠폰 및 포인트가 모두 소멸되어 복원되지 않습니다."]} />
      <ScreenHeading title="개인정보 파기" className="mt-9" />
      <p className="mt-1 text-sm leading-normal break-keep text-muted-foreground">개인정보는 재가입 제한기간 경과 후 즉시 파기됩니다. 단, 관련 법령에 따라 아래 정보는 일정기간 보관됩니다.</p>
      <DescriptionList className="mt-4 gap-3 rounded-md bg-muted p-4 text-xs [&_dt]:min-w-0 [&_dt]:shrink [&_dt]:text-foreground" items={[
        { label: "계약 또는 청약 철회 등에 관한 기록", value: "5년" },
        { label: "대금결제 및 재화 등 공급에 관한 기록", value: "5년" },
        { label: "소비자의 불만 또는 분쟁처리에 관한 기록", value: "3년" },
        { label: "웹 사이트 방문기록", value: "3개월" },
      ]} />
      <Label htmlFor={id} required className="mt-9">탈퇴 사유를 입력해주세요.</Label>
      <Textarea id={id} aria-describedby={`${id}-count`} maxLength={limit} placeholder="100자 이내로 입력해주세요." value={reason} onChange={(event) => setReason(event.currentTarget.value)} className="mt-2 min-h-22 rounded-sm" />
      <p id={`${id}-count`} className="mt-1 text-right text-xs leading-normal text-muted-foreground">{reason.length}/{limit}</p>
    </SubLayout>
  );
}
