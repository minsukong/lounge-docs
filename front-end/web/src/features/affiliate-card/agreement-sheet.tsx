"use client";

import { useState } from "react";
import { AffiliateCardPlate } from "@lounge/ui/affiliate-card";
import { AgreementList, type AgreementItem } from "@lounge/ui/agreement-list";
import { Button } from "@lounge/ui/button";
import { DrawerSheet } from "@lounge/ui/drawer";
import type { AffiliateCard } from "./affiliate-card.types";

/** 제휴카드 등록 약관. 약관 본문과 시행일은 관리자에서 받습니다(TBD). */
export const cardTerms: AgreementItem[] = [
  { id: "electronic-finance", label: "전자금융거래 이용약관" },
  { id: "privacy", label: "개인정보 수집 및 이용 동의" },
  { id: "third-party", label: "개인정보 제3자 제공 동의" },
  { id: "issuer", label: "카드사 개인(신용)정보 제공 동의" },
  { id: "policy", label: "개인정보 처리방침" },
];

/** 약관 동의하고 등록(F-1, F-2) */
export function AgreementSheet({ open, card, defaultAccepted = [], onClose, onView, onAgree }: {
  open: boolean;
  card: AffiliateCard;
  defaultAccepted?: string[];
  onClose: () => void;
  onView?: (id: string) => void;
  onAgree?: () => void;
}) {
  const [accepted, setAccepted] = useState(defaultAccepted);
  return (
    <DrawerSheet
      open={open} onClose={onClose} title={card.name} description={card.detail}
      leading={<AffiliateCardPlate src={card.image} className="w-7" />}
      footer={<Button size="lg" disabled={!cardTerms.every(({ id }) => accepted.includes(id))} onClick={onAgree}>동의하고 카드 등록</Button>}
    >
      <AgreementList items={cardTerms} value={accepted} onChange={setAccepted} onView={onView ?? (() => {})} />
    </DrawerSheet>
  );
}
