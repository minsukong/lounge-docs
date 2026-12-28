"use client";

import { useState } from "react";
import { AffiliateCardBadge } from "@lounge/ui/affiliate-card";
import { Alert } from "@lounge/ui/alert";
import { Button } from "@lounge/ui/button";
import { DrawerSheet } from "@lounge/ui/drawer";
import { PassArtwork, type PassKind } from "@lounge/ui/pass";
import { QuantityStepper } from "@lounge/ui/quantity-stepper";
import { Select } from "@lounge/ui/select";

function SummaryRow({ label, value }: { label: string; value: string }) {
  return <p className="flex justify-between gap-2 rounded-sm bg-sidebar px-3 py-2.5"><span>{label}</span><span className="shrink-0">{value}</span></p>;
}

/**
 * 이용권 받기 시트(I-2 옵션 없음, I-3 상품옵션, I-3-1 동반인 유료 추가).
 * 금액 계산과 결제는 연동 단계에서 정하고, 여기서는 받은 표시 문구만 보여 줍니다.
 */
export function PassIssueSheet({ open, kind, title, cardName, uses, freePeople, freeDescription, options, companion, onClose, onConfirm }: {
  open: boolean;
  kind: PassKind;
  title: string;
  cardName: string;
  uses?: string;
  /** "본인 1명" */
  freePeople: string;
  freeDescription: string;
  /** 상품옵션. 없으면 선택칸을 뺍니다. */
  options?: string[];
  /** 유료 동반인 추가. 수량이 1 이상이면 결제 버튼으로 바뀝니다. */
  companion?: { options: string[]; quantity: number; max?: number; unitPriceLabel: string; priceLabel: string; payCard: string };
  onClose: () => void;
  onConfirm?: (value: { option?: string | null; companionOption?: string | null; companions: number }) => void;
}) {
  const [option, setOption] = useState<string | null>(null);
  const [companionOption, setCompanionOption] = useState<string | null>(null);
  const [companions, setCompanions] = useState(companion?.quantity ?? 0);
  const paid = Boolean(companion && companions > 0);
  return (
    <DrawerSheet
      open={open} onClose={onClose} title={title} leading={<PassArtwork kind={kind} boxed />}
      description={<span className="flex flex-wrap items-center gap-1">{cardName}{uses && <span className="inline-flex h-5 items-center rounded-full bg-primary px-2 text-[0.6875rem] font-medium text-primary-foreground">{uses}</span>}</span>}
      footer={<>
        <Button variant="secondary" size="lg" onClick={onClose}>취소</Button>
        <Button size="lg" onClick={() => onConfirm?.({ option, companionOption, companions })}>{paid ? `${companion?.priceLabel} 결제` : "무료 이용권 받기"}</Button>
      </>}
    >
      <div className="grid gap-3 text-sm leading-normal">
        <div>
          <p className="flex justify-between gap-2 font-bold"><span>무료 이용인원</span><span>{freePeople}</span></p>
          <p className="text-xs text-muted-foreground">{freeDescription}</p>
        </div>
        {options && <Select label="상품옵션 선택하기" options={options} value={option} onChange={setOption} />}
        {!paid && <SummaryRow label="무료 이용" value="1명" />}
        {companion && (
          <div className="grid gap-2 rounded-md border p-3">
            <div className="flex items-start justify-between gap-2">
              <p><strong className="block">동반인 추가</strong><span className="text-xs text-muted-foreground">동반인은 유료이며 이 화면에서 바로 결제</span></p>
              <QuantityStepper label="동반인 수" size="sm" min={0} max={companion.max} value={companions} onChange={setCompanions} />
            </div>
            {paid && <>
              <Select label="동반인 옵션 선택하기" options={companion.options} value={companionOption} onChange={setCompanionOption} />
              <SummaryRow label={`동반인 ${companions}명 × ${companion.unitPriceLabel}`} value={companion.priceLabel} />
              <p className="flex items-center justify-between gap-2 text-xs"><span className="min-w-0 break-keep">결제카드 {companion.payCard}</span><AffiliateCardBadge kind="simple-pay" /></p>
            </>}
          </div>
        )}
        {paid && <p className="flex justify-between text-base font-bold"><span>결제 금액</span><span>{companion?.priceLabel}</span></p>}
        <Alert variant="info">
          {paid ? <>본인 무료 이용권과 동반인 이용권이 함께 발급돼요. 받은 뒤 <b>24시간 내 미사용</b>시 자동 취소됩니다.</> : <>받은 뒤 <b>24시간 내 미사용</b>시 자동 취소되며, 카드사 이용 횟수도 복구됩니다.</>}
        </Alert>
      </div>
    </DrawerSheet>
  );
}
