"use client";

import { useState } from "react";
import { Button } from "@lounge/ui/button";
import { Checkbox } from "@lounge/ui/checkbox";
import { DescriptionList, type DescriptionItem } from "@lounge/ui/description-list";
import { DrawerSheet } from "@lounge/ui/drawer";
import { LoungeIcon } from "@lounge/ui/icon";
import { QuantityStepper } from "@lounge/ui/quantity-stepper";
import { ProductLine, type SalesProduct } from "./product-line";
import { SalesLayout, SalesSection, SalesSummary, type SalesNavigation } from "./sales-layout";

export type CartItem = {
  product: SalesProduct;
  /** 옵션이 있는 상품: "인원 x 3명, 매수 x 4개" → 옵션변경 버튼 */
  option?: string;
  /** 옵션이 없는 상품: 수량 스테퍼 */
  quantity?: { value: number; min?: number; max?: number };
  amounts: DescriptionItem[];
  total: string;
};

/** 옵션(또는 수량) + 금액 내역. 장바구니와 주문서 상품 카드가 함께 씁니다. */
export function OrderAmounts({ name, option, quantity, amounts, total, onOption, onQuantity }: Omit<CartItem, "product"> & { name: string; onOption?: () => void; onQuantity?: (value: number) => void }) {
  return (
    <>
      <div className="flex min-h-8 items-center justify-between gap-3 text-sm leading-normal text-muted-foreground">
        <span className="min-w-0 break-keep">{option ?? "매수"}</span>
        {quantity
          ? <QuantityStepper label={name + " 매수"} value={quantity.value} min={quantity.min} max={quantity.max} onChange={onQuantity} />
          : <Button variant="outline" size="sm" className="bg-background px-2 text-sm" onClick={onOption}>옵션변경</Button>}
      </div>
      <DescriptionList items={amounts} className="mt-3 [&_dd]:text-muted-foreground [&_dd.text-destructive]:text-destructive [&_dt]:text-muted-foreground" />
      <p className="mt-2 flex items-center justify-between gap-3 text-sm leading-normal"><span className="text-muted-foreground">결제금액</span><strong className="text-lg">{total}</strong></p>
    </>
  );
}

/** 장바구니(SC-ORD-A010000) */
export function CartScreen({ items, defaultSelected, summary, total, nav, onSelect, onRemove, onOption, onQuantity, onCheckout, className }: {
  items: CartItem[];
  defaultSelected: string[];
  summary: DescriptionItem[];
  total: string;
  nav?: SalesNavigation;
  onSelect?: (ids: string[]) => void;
  onRemove?: (ids: string[]) => void;
  onOption?: (id: string) => void;
  onQuantity?: (id: string, value: number) => void;
  onCheckout?: (ids: string[]) => void;
  className?: string;
}) {
  const [selected, setSelected] = useState(defaultSelected);
  const select = (ids: string[]) => { setSelected(ids); onSelect?.(ids); };
  const all = items.every(({ product }) => selected.includes(product.id));
  return (
    <SalesLayout className={className} title="장바구니" nav={nav}>
      <div>
        <div className="flex items-center gap-2 border-b pb-4 leading-normal">
          <label htmlFor="cart-all" className="flex min-w-0 flex-1 cursor-pointer items-center gap-2"><Checkbox id="cart-all" checked={all} onCheckedChange={(checked) => select(checked ? items.map(({ product }) => product.id) : [])} /><span className="text-lg font-bold">전체 선택</span><span className="text-xs">총 {items.length}개</span></label>
          <Button variant="outline" size="sm" className="bg-background px-3 text-sm" disabled={!selected.length} onClick={() => onRemove?.(selected)}>선택삭제</Button>
        </div>
        <ul className="grid gap-9 pt-4">
          {items.map(({ product, ...amounts }) => (
            <li key={product.id} className="grid grid-cols-[1rem_minmax(0,1fr)] gap-x-2 gap-y-4">
              <Checkbox aria-label={product.name + " 선택"} checked={selected.includes(product.id)} onCheckedChange={(checked) => select(checked ? [...selected, product.id] : selected.filter((id) => id !== product.id))} />
              <div className="flex min-w-0 items-start gap-2">
                <ProductLine product={product} />
                <button type="button" aria-label={product.name + " 삭제"} onClick={() => onRemove?.([product.id])} className="grid size-6 shrink-0 place-items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"><LoungeIcon name="x" size={16} /></button>
              </div>
              <div className="col-start-2 rounded-md bg-card p-5"><OrderAmounts name={product.name} {...amounts} onOption={() => onOption?.(product.id)} onQuantity={(value) => onQuantity?.(product.id, value)} /></div>
            </li>
          ))}
        </ul>
      </div>
      <SalesSection title="총 결제금액" divided><SalesSummary items={summary} total={total} /></SalesSection>
      <Button className="w-full" disabled={!selected.length} onClick={() => onCheckout?.(selected)}>결제하기</Button>
    </SalesLayout>
  );
}

/** 옵션변경 시트(인원·매수) */
export function CartOptionSheet({ open, options, onClose, onConfirm }: { open: boolean; options: { label: string; value: number; max?: number }[]; onClose: () => void; onConfirm?: (values: number[]) => void }) {
  const [values, setValues] = useState(options.map(({ value }) => value));
  return (
    <DrawerSheet open={open} onClose={onClose} align="center" title={<span className="text-xl">옵션변경</span>} footer={<><Button size="lg" variant="secondary" onClick={onClose}>취소</Button><Button size="lg" onClick={() => onConfirm?.(values)}>확인</Button></>}>
      <ul className="divide-y divide-dashed">
        {options.map(({ label, max }, index) => (
          <li key={label} className="flex items-center justify-between gap-3 py-4 text-sm first:pt-0 last:pb-0"><span className="text-muted-foreground">{label}</span><QuantityStepper label={label} value={values[index]} max={max} onChange={(value) => setValues((current) => current.map((item, position) => (position === index ? value : item)))} /></li>
        ))}
      </ul>
    </DrawerSheet>
  );
}
