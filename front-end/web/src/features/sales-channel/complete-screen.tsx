import type { ReactNode } from "react";
import { Button } from "@lounge/ui/button";
import { DescriptionList } from "@lounge/ui/description-list";
import { LoungeIcon } from "@lounge/ui/icon";
import { SalesLayout, type SalesNavigation } from "./sales-layout";

/** 주문 완료(SC-ORD-G010000) */
export function CompleteScreen({ orderNumber, productName, banner, nav, onVoucher, className }: { orderNumber: string; productName: string; banner?: ReactNode; nav?: SalesNavigation; onVoucher?: () => void; className?: string }) {
  return (
    <SalesLayout className={className} title="주문 완료" nav={nav}>
      <div className="grid justify-items-center pt-13 text-center"><LoungeIcon name="order-complete" size={72} className="bg-contain" aria-hidden /><h2 className="text-lg leading-normal font-bold">주문 완료되었습니다</h2></div>
      <div className="text-sm leading-normal">
        <DescriptionList layout="start" className="rounded-md bg-card p-5 [&_dt]:w-auto [&_dt]:text-xs [&_dt]:leading-[1.75] [&_dt]:text-muted-foreground" items={[{ label: "주문번호", value: orderNumber }, { label: "주문상품", value: productName }]} />
        <p className="mt-4 break-keep">구매한 이용권은 이메일 또는 문자 메시지(또는 카카오톡)로 전송되었습니다.</p>
      </div>
      <Button className="w-full" onClick={onVoucher}>구매한 이용권 보기</Button>
      <Button variant="link" className="mx-auto text-foreground" onClick={nav?.onHome}>홈으로 이동<LoungeIcon name="chevron-right" /></Button>
      {banner}
    </SalesLayout>
  );
}
