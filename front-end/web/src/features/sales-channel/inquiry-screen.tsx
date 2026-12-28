"use client";

import { useState } from "react";
import { Button } from "@lounge/ui/button";
import { Textarea } from "@lounge/ui/textarea";
import { AuthField } from "../auth/auth-fields";
import { PrivacyConsent } from "./checkout-payment";
import { ProductThumb } from "./product-line";
import { SalesActions, SalesCard, SalesLayout, type SalesNavigation } from "./sales-layout";

const minimum = 10;

/** 고객센터 1:1 문의하기. 회원(SC-CMM-A000000)과 비회원(SC-CMM-B000000, 구매자 정보·동의 추가) */
export function InquiryScreen({ member = false, product, defaultAgreed = false, nav, onSubmit, className }: {
  member?: boolean;
  product: { name: string; image: string; code: string };
  defaultAgreed?: boolean;
  nav?: SalesNavigation;
  onSubmit?: (text: string) => void;
  className?: string;
}) {
  const [text, setText] = useState("");
  const [agreed, setAgreed] = useState(defaultAgreed);
  return (
    <SalesLayout className={className} title="고객센터 문의하기" nav={nav}>
      <div className="grid gap-4">
        <SalesCard title="구매 정보">
          {!member && <div className="mb-4 grid gap-4 border-b pb-4"><AuthField label="구매자 이름" autoComplete="name" placeholder="홍길순" /><AuthField label="이메일" type="email" autoComplete="email" placeholder="honggilsun@tlds.co.kr" /></div>}
          <div className="flex gap-3 leading-normal">
            <ProductThumb src={product.image} />
            <div className="flex min-w-0 flex-col"><h3 className="text-base break-keep">{product.name}</h3><p className="mt-auto text-sm"><span className="block text-xs text-muted-foreground">이용권 번호</span>{product.code}</p></div>
          </div>
        </SalesCard>
        <SalesCard title="문의 내용"><Textarea aria-label="문의 내용" minLength={minimum} placeholder="최소 10자 이상 입력해주세요." value={text} onChange={(event) => setText(event.currentTarget.value)} className={member ? "min-h-79 rounded-sm" : "min-h-45 rounded-sm"} /></SalesCard>
      </div>
      {!member && <PrivacyConsent checked={agreed} onChange={setAgreed} />}
      <SalesActions><Button variant="secondary" className="bg-background" onClick={nav?.onBack}>취소</Button><Button disabled={text.trim().length < minimum || (!member && !agreed)} onClick={() => onSubmit?.(text.trim())}>전송하기</Button></SalesActions>
    </SalesLayout>
  );
}
