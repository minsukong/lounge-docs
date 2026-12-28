"use client";

import { useState } from "react";
import { Button } from "@lounge/ui/button";
import type { DescriptionItem } from "@lounge/ui/description-list";
import { OrderAmounts, type CartItem } from "./cart-screen";
import { CardAuthCard, PaymentMethodCard, PrivacyConsent } from "./checkout-payment";
import { BuyerCard, RecipientCard, SenderCard } from "./checkout-people";
import { ProductLine } from "./product-line";
import { SalesCard, SalesLayout, SalesSection, SalesSummary, type SalesNavigation } from "./sales-layout";

export type CheckoutScreenProps = {
  /** 구매(본인) 또는 선물 */
  purpose: "buy" | "gift";
  /** 로그인 회원. 없으면 비회원 주문서(구매자 정보·개인정보 동의 추가) */
  member?: { name: string };
  item: CartItem;
  /** 결제수단 프로모션 영역 노출 여부(운영) */
  promotion?: boolean;
  summary: DescriptionItem[];
  total: string;
  defaultAgreed?: boolean;
  nav?: SalesNavigation;
  onCoupon?: () => void;
  onOption?: () => void;
  onPickFriend?: () => void;
  onPay?: () => void;
  className?: string;
};

/**
 * 주문서 한 화면으로 네 가지를 만듭니다: 회원 구매(SC-ORD-B) · 비회원 구매(C) · 회원 선물(D) · 비회원 선물(E).
 * 판매채널에는 포인트와 제휴카드 결제가 없습니다. 결제·쿠폰 연동은 하지 않고 눌림만 알립니다.
 */
export function CheckoutScreen({ purpose, member, item, promotion, summary, total, defaultAgreed = false, nav, onCoupon, onOption, onPickFriend, onPay, className }: CheckoutScreenProps) {
  const gift = purpose === "gift";
  const [agreed, setAgreed] = useState(defaultAgreed);
  const { product, ...amounts } = item;
  return (
    <SalesLayout className={className} title={gift ? "선물하기" : "주문서"} nav={nav}>
      {!member && <BuyerCard purpose={purpose} />}
      {gift && <SenderCard memberName={member?.name} />}
      {gift && <RecipientCard member={Boolean(member)} onPickFriend={onPickFriend} />}
      <SalesCard title={gift ? "선물할 상품 (1건)" : "주문 상품 (1건)"} collapsible>
        <div className="border-b pb-4"><ProductLine product={product} /></div>
        <div className="pt-4"><OrderAmounts name={product.name} {...amounts} onOption={onOption} /></div>
      </SalesCard>
      <SalesCard title="쿠폰"><Button className="w-full" onClick={onCoupon}>쿠폰 등록하기</Button></SalesCard>
      <CardAuthCard />
      <PaymentMethodCard member={Boolean(member)} promotion={promotion} />
      <SalesSection title="결제정보" divided><SalesSummary items={summary} total={total} /></SalesSection>
      {!member && <PrivacyConsent checked={agreed} onChange={setAgreed} />}
      <Button className="w-full" disabled={!member && !agreed} onClick={onPay}>{gift ? "결제 및 선물하기" : "결제하기"}</Button>
    </SalesLayout>
  );
}
