"use client";

import { useState, type ReactNode } from "react";
import { BulletList } from "@lounge/ui/bullet-list";
import { Button } from "@lounge/ui/button";
import { DrawerSheet } from "@lounge/ui/drawer";
import { LoungeIcon } from "@lounge/ui/icon";
import { ProductDealBar, ProductPrice } from "@lounge/ui/product-display";
import { Select } from "@lounge/ui/select";
import { LoungeFinderButton, SalesLayout, SalesNotice, type SalesNavigation } from "./sales-layout";

export type GuideSection = { title: string; items: string[] };

/** 상품소개·이용안내·유의사항 카드. 상품 상세와 이용권 보기가 함께 씁니다. */
export function GuideCard({ sections, muted = false }: { sections: GuideSection[]; muted?: boolean }) {
  return (
    <div className={muted ? "divide-y divide-background rounded-md bg-sidebar" : "divide-y rounded-md bg-card shadow-[0_4px_12px_rgba(0,0,0,0.08)]"}>
      {sections.map(({ title, items }) => <section key={title} className="p-5"><h3 className="mb-1.5 text-sm leading-normal font-bold">{title}</h3><BulletList items={items} className="gap-0" /></section>)}
    </div>
  );
}

export type SalesDetailScreenProps = {
  name: string;
  subtitle?: string;
  image: ReactNode;
  price: number;
  originalPrice?: number;
  discount?: string;
  dealSeconds?: number;
  notice?: ReactNode;
  benefit?: { title: string; text: string };
  sections: GuideSection[];
  /** 국내 라운지 상품이면 사용처 보기 버튼을 띄웁니다. */
  loungeFinder?: boolean;
  /** 담은 상품 수. 상품이 하나뿐인 채널은 넣지 않아 가방 버튼을 숨깁니다. */
  cartCount?: number;
  nav?: SalesNavigation;
  onFindLounge?: () => void;
  onGift?: () => void;
  onBuy?: () => void;
  className?: string;
};

/** 상품 상세(SC-MAI-B010000) */
export function SalesDetailScreen({ name, subtitle, image, price, originalPrice, discount, dealSeconds, notice, benefit, sections, loungeFinder = false, cartCount, nav, onFindLounge, onGift, onBuy, className }: SalesDetailScreenProps) {
  return (
    <SalesLayout className={className} title="상세정보" cartCount={cartCount} nav={nav} notice={notice && <SalesNotice>{notice}</SalesNotice>} bodyClassName="gap-0 px-0 pt-0 pb-5"
      footer={<PurchaseActions onGift={onGift} onBuy={onBuy} />}>
      <div className="relative aspect-[375/257] w-full overflow-hidden [&_img]:size-full [&_img]:object-cover">{image}{dealSeconds !== undefined && <ProductDealBar seconds={dealSeconds} />}</div>
      <div className="flex flex-1 flex-col gap-9 px-(--fluid-gutter) pt-5">
        <div>
          {subtitle && <p className="text-xs leading-normal text-muted-foreground">{subtitle}</p>}
          <h2 className="text-base leading-normal font-bold break-keep">{name}</h2>
          <ProductPrice className="mt-3" align="end" size="lg" price={price} originalPrice={originalPrice} discount={discount} />
        </div>
        {benefit && (
          <section className="relative rounded-md bg-card p-5 leading-normal shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
            <h3 className="mb-2 text-lg font-bold text-primary">{benefit.title}</h3><p className="text-sm break-keep whitespace-pre-line">{benefit.text}</p>
            <span aria-hidden className="absolute right-4 bottom-4 flex items-end"><LoungeIcon name="benefit-diamond" size={18} className="-me-1.5 bg-contain" /><LoungeIcon name="benefit-diamond" size={44} className="bg-contain" /></span>
          </section>
        )}
        <GuideCard sections={sections} />
        {loungeFinder && <div className="sticky bottom-3 z-10"><LoungeFinderButton onClick={onFindLounge} /></div>}
      </div>
    </SalesLayout>
  );
}

function PurchaseActions({ disabled = false, onGift, onBuy }: { disabled?: boolean; onGift?: () => void; onBuy?: () => void }) {
  return <><Button size="lg" variant="secondary" disabled={disabled} onClick={onGift}>선물하기</Button><Button size="lg" disabled={disabled} onClick={onBuy}>구매하기</Button></>;
}

/** 상품 옵션 선택 시트. 옵션 개수·이름은 상품마다 다릅니다. */
export function ProductOptionSheet({ open, options, onClose, onGift, onBuy }: { open: boolean; options: { label: string; choices: string[] }[]; onClose: () => void; onGift?: (values: string[]) => void; onBuy?: (values: string[]) => void }) {
  const [values, setValues] = useState<string[]>([]);
  return (
    <DrawerSheet open={open} onClose={onClose} align="center" title={<span className="text-sm">상품 옵션</span>} footer={<PurchaseActions onGift={() => onGift?.(values)} onBuy={() => onBuy?.(values)} />}>
      <div className="grid gap-2 border-b pb-4">
        {options.map(({ label, choices }, index) => <Select key={label} label={label} options={choices} value={values[index] ?? null} onChange={(value) => setValues((current) => { const next = [...current]; next[index] = value ?? ""; return next; })} />)}
      </div>
    </DrawerSheet>
  );
}
