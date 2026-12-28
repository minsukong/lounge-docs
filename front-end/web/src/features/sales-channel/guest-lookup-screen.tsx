"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@lounge/ui/button";
import { Tabs } from "@lounge/ui/tabs";
import { AuthField } from "../auth/auth-fields";
import { SalesActions, SalesCard, SalesLayout, SalesNotice, type SalesNavigation } from "./sales-layout";

/** 비회원 주문 조회 정보 입력(SC-ORD-I010000) */
export function GuestLookupScreen({ notice, defaultCode = "", nav, onSubmit, className }: { notice?: ReactNode; defaultCode?: string; nav?: SalesNavigation; onSubmit?: () => void; className?: string }) {
  const [code, setCode] = useState(defaultCode);
  return (
    <SalesLayout className={className} title="주문/결제 내역" nav={nav} notice={notice && <SalesNotice>{notice}</SalesNotice>}>
      <section>
        <h2 className="mb-3 text-lg leading-normal font-bold">구매자 정보</h2>
        <div className="grid gap-4">
          <SalesCard><AuthField label="이름" autoComplete="name" placeholder="홍길동" /></SalesCard>
          <SalesCard><Tabs label="연락처 종류" fill className="gap-4" items={[
            { label: "휴대폰 번호", content: <AuthField label="휴대폰 번호" type="tel" autoComplete="tel" placeholder="01012345678" /> },
            { label: "이메일 주소", content: <AuthField label="이메일 주소" type="email" autoComplete="email" placeholder="이메일 주소를 입력해주세요." /> },
          ]} /></SalesCard>
          <SalesCard><Tabs label="번호 종류" fill className="gap-4" items={[
            { label: "이용권 번호", content: <AuthField label="이용권 번호" value={code} onChange={(event) => setCode(event.currentTarget.value)} /> },
            { label: "결제 승인번호", content: <AuthField label="결제 승인번호" inputMode="numeric" /> },
          ]} /></SalesCard>
        </div>
      </section>
      <SalesActions><Button size="lg" variant="secondary" className="bg-background" onClick={nav?.onBack}>취소</Button><Button size="lg" onClick={onSubmit}>조회하기</Button></SalesActions>
    </SalesLayout>
  );
}
