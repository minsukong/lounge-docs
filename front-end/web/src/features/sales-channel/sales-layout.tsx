"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@lounge/ui/button";
import { DescriptionList, type DescriptionItem } from "@lounge/ui/description-list";
import { LoungeIcon } from "@lounge/ui/icon";
import { SalesChannelCartButton, SalesChannelHeader } from "@lounge/ui/sales-channel-header";
import { cn } from "@lounge/ui/utils";
import { AppLayout } from "../../components/layout/app-layout";

export type SalesNavigation = {
  onBack?: () => void;
  onClose?: () => void;
  onHome?: () => void;
  onCart?: () => void;
};

/**
 * 판매채널 하위 화면 틀: 뒤로 가기(또는 닫기) + 왼쪽 제목 + 가방·홈 헤더, 회색 바탕 본문.
 * 구역은 SalesCard로 쌓고, 구역 사이 간격은 36px입니다.
 */
export function SalesLayout({ title, close = false, cartCount, nav = {}, notice, footer, bodyClassName, className, children }: {
  title: string;
  /** 뒤로 가기·홈 대신 오른쪽 닫기만 둡니다(웹뷰로 띄우는 화면). */
  close?: boolean;
  /** 담은 상품 수. 넣으면 가방 버튼을 보입니다. 가방은 메인과 상품 상세에만 있습니다(기획서). */
  cartCount?: number;
  nav?: SalesNavigation;
  notice?: ReactNode;
  footer?: ReactNode;
  bodyClassName?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <AppLayout
      className={className}
      topButton={false}
      header={(
        <SalesChannelHeader
          title={title}
          leading={!close && <Button variant="ghost" size="icon-sm" aria-label="뒤로 가기" onClick={nav.onBack}><LoungeIcon name="chevron-left" className="size-6" /></Button>}
          action={close
            ? <Button variant="ghost" size="icon-sm" aria-label="닫기" onClick={nav.onClose}><LoungeIcon name="x" className="size-6" /></Button>
            : <>
                {cartCount !== undefined && <SalesCartButton count={cartCount} onClick={nav.onCart} />}
                <Button variant="ghost" size="icon-sm" aria-label="홈" onClick={nav.onHome}><LoungeIcon name="home" className="size-6" /></Button>
              </>}
        />
      )}
      footer={footer && <div className="flex gap-2 px-(--fluid-gutter) pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] [&>*]:min-w-0 [&>*]:flex-1">{footer}</div>}
    >
      <div className="min-h-full bg-sidebar">
        {notice}
        <div className={cn("flex flex-col gap-9 px-(--fluid-gutter) pt-5 pb-12", bodyClassName)}>{children}</div>
      </div>
    </AppLayout>
  );
}

/** 헤더 가방 버튼. 0개면 숫자를 숨기고, 10개부터 '9+'로 표시합니다. */
export function SalesCartButton({ count, onClick }: { count: number; onClick?: () => void }) {
  return <SalesChannelCartButton countLabel={count > 9 ? "9+" : count > 0 ? String(count) : undefined} aria-label={count > 0 ? `장바구니, 상품 ${count}개` : "장바구니"} onClick={onClick} />;
}

/** 흰 카드 구역. collapsible이면 제목 오른쪽 화살표로 접고 폅니다. */
export function SalesCard({ title, collapsible = false, className, children }: { title?: ReactNode; collapsible?: boolean; className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <section className={cn("rounded-md bg-card p-5", className)}>
      {title && (collapsible ? (
        <h2 className={cn("text-lg leading-normal font-bold", open && "mb-2")}>
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center justify-between gap-2 rounded-sm text-left outline-none focus-visible:ring-2 focus-visible:ring-ring">
            {title}<LoungeIcon name={open ? "chevron-up" : "chevron-down"} className="shrink-0" />
          </button>
        </h2>
      ) : <h2 className="mb-3 text-lg leading-normal font-bold">{title}</h2>)}
      {(!collapsible || open) && children}
    </section>
  );
}

/** 카드 밖 제목이 있는 구역(결제정보, 개인정보 동의 등) */
export function SalesSection({ title, divided = false, children }: { title: string; divided?: boolean; children: ReactNode }) {
  return (
    <section className={cn(divided && "border-t pt-9")}>
      <h2 className="mb-3 text-lg leading-normal font-bold">{title}</h2>
      {children}
    </section>
  );
}

/** 금액 요약: 내역 카드 + 합계 카드(같은 폭, 2px 간격). children은 합계 아래 버튼 자리입니다. */
export function SalesSummary({ items, totalLabel = "결제 예정 금액", total, method, children }: {
  items: DescriptionItem[];
  totalLabel?: string;
  total: string;
  /** 결제 수단 한 줄: ["신한카드", "465887*********111*"] */
  method?: [string, string];
  children?: ReactNode;
}) {
  return (
    <div className="grid gap-0.5">
      <DescriptionList items={items} className="gap-3 rounded-md bg-card p-5 [&_dt]:text-foreground" />
      <div className="rounded-md bg-card p-5 leading-normal">
        {method && <p className="mb-1 flex justify-between gap-3 text-xs"><span>{method[0]}</span><span>{method[1]}</span></p>}
        <p className="flex items-center justify-between gap-3 font-bold"><span className="text-sm">{totalLabel}</span><span className="text-lg">{total}</span></p>
        {children}
      </div>
    </div>
  );
}

/** 헤더 바로 아래 하늘색 안내 띠. 닫으면 사라집니다. */
export function SalesNotice({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div role="note" className="relative bg-info-muted px-12 py-3.5 text-center text-sm leading-normal break-keep">
      {children}
      <button type="button" aria-label="안내 닫기" onClick={() => setOpen(false)} className="absolute top-1/2 right-4 grid size-6 -translate-y-1/2 place-items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"><LoungeIcon name="x" size={20} /></button>
    </div>
  );
}

/** 떠 있는 '이용할 수 있는 라운지 보기' 버튼. 사용처 검색 화면을 엽니다. */
export function LoungeFinderButton({ onClick, className }: { onClick?: () => void; className?: string }) {
  return (
    <button type="button" onClick={onClick} className={cn("pressable flex min-h-16 w-full items-center justify-between gap-2 rounded-[1.25rem] border bg-card px-4 text-left text-sm leading-normal text-muted-foreground shadow-[0_4px_12px_rgba(0,0,0,0.12)] outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}>
      이용할 수 있는 국내 공항 라운지 보기<LoungeIcon name="chevron-right" size={20} className="shrink-0" />
    </button>
  );
}

/** '이미지로 저장' 버튼(이용권, 영수증). 저장 방식은 앱 연동 규격 TBD입니다. */
export function SaveImageButton({ onClick }: { onClick?: () => void }) {
  return <Button variant="outline" size="sm" className="ml-auto flex bg-background px-2 text-sm" onClick={onClick}>이미지로 저장<LoungeIcon name="download" size={14} /></Button>;
}

/** 나란한 버튼 두 개(본문 안) */
export function SalesActions({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("flex gap-2 [&>*]:min-w-0 [&>*]:flex-1", className)}>{children}</div>;
}
