import { Button } from "@lounge/ui/button";
import { DrawerSheet } from "@lounge/ui/drawer";
import { cn } from "@lounge/ui/utils";
import { GuideCard, type GuideSection } from "./detail-screen";
import { LoungeFinderButton, SalesActions, SalesLayout, SaveImageButton, type SalesNavigation } from "./sales-layout";

export type Voucher = { title: string; validUntil: string; place: string; qr: string; code: string; sections: GuideSection[] };
type VoucherActions = { onSave?: () => void; onInquiry?: () => void; onKakao?: () => void; onFindLounge?: () => void };

/** 구매한 이용권 내용. 흰 시트에서는 회색 카드, 회색 화면에서는 흰 카드로 바뀝니다. */
function VoucherContent({ voucher, onSheet = false, onSave, onInquiry, onKakao, onFindLounge }: { voucher: Voucher; onSheet?: boolean } & VoucherActions) {
  const outer = onSheet ? "bg-sidebar" : "bg-card";
  const inner = onSheet ? "bg-card" : "bg-sidebar";
  return (
    <div className="flex flex-col gap-9">
      <div>
        <SaveImageButton onClick={onSave} />
        <section className={cn("mt-4 rounded-md p-5 text-center leading-normal", outer)}>
          <h2 className="mb-4 text-xl font-bold break-keep">{voucher.title}</h2>
          <div className={cn("grid justify-items-center rounded-md px-4 py-10", inner)}>
            <p className="text-xs">유효기간 <time className="ms-1">{voucher.validUntil}</time></p>
            <p className="mt-1 mb-3 text-xl font-bold">{voucher.place}</p>
            {/* eslint-disable-next-line @next/next/no-img-element -- QR은 작은 고정 크기 이미지라 최적화가 필요 없습니다. */}
            <img src={voucher.qr} alt="이용권 QR 코드" className="size-30 bg-white [image-rendering:pixelated]" />
            <p className="mt-3 text-xs tabular-nums [word-spacing:0.4em]">{voucher.code}</p>
          </div>
        </section>
      </div>
      <GuideCard sections={voucher.sections} muted={onSheet} />
      <section>
        <h2 className="mb-2 text-base leading-normal font-bold">고객센터</h2>
        <div className={cn("rounded-md p-5 text-center text-sm leading-normal", outer)}>
          <p>평일 <span className="ms-1">09:00~17:30</span></p>
          <p className="mt-2">점심시간 12:00 ~ 13:00, 주말/공휴일 휴무</p>
          <SalesActions className="mt-4"><Button variant="secondary" className={onSheet ? undefined : "bg-background"} onClick={onInquiry}>1:1 문의</Button><Button onClick={onKakao}>카카오톡 문의</Button></SalesActions>
        </div>
      </section>
      <div className="sticky bottom-3 z-10"><LoungeFinderButton onClick={onFindLounge} /></div>
    </div>
  );
}

/** 주문 완료에서 바로 보는 이용권 시트(SC-ORD-H010000) */
export function VoucherSheet({ open, voucher, onClose, ...actions }: { open: boolean; voucher: Voucher; onClose: () => void } & VoucherActions) {
  return <DrawerSheet open={open} onClose={onClose} title={<span className="sr-only">구매 이용권 보기</span>} className="[&_header]:absolute"><VoucherContent voucher={voucher} onSheet {...actions} /></DrawerSheet>;
}

/** 메시지 링크로 여는 이용권 전체 화면(SC-ORD-H010000) */
export function VoucherScreen({ voucher, nav, className, ...actions }: { voucher: Voucher; nav?: SalesNavigation; className?: string } & VoucherActions) {
  return <SalesLayout className={className} title="구매 이용권 보기" close nav={nav}><VoucherContent voucher={voucher} {...actions} /></SalesLayout>;
}
