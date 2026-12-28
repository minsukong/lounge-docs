import type { ReactNode } from "react";
import { Badge } from "@lounge/ui/badge";
import { Button } from "@lounge/ui/button";
import type { DescriptionItem } from "@lounge/ui/description-list";
import { LoungeIcon } from "@lounge/ui/icon";
import { ProductThumb } from "./product-line";
import { SalesActions, SalesCard, SalesLayout, SalesNotice, SalesSection, SalesSummary, type SalesNavigation } from "./sales-layout";

export type OrderedProduct = { id: string; orderNumber: string; name: string; image: string; code: string; confirmedAt: string; quantity: string };
export type OrderGroup = {
  id: string;
  used: boolean;
  products: OrderedProduct[];
  amounts: DescriptionItem[];
  method: [string, string];
  total: string;
};

function OrderedProductRow({ product, used }: { product: OrderedProduct; used: boolean }) {
  return (
    <li className="flex gap-3 py-4 leading-normal first:pt-0 last:pb-0">
      <ProductThumb src={product.image} overlay={<Badge variant={used ? "secondary" : "default"}>{used ? "사용" : "미사용"}</Badge>} />
      <div className="min-w-0 flex-1">
        <p className="text-xs break-all text-muted-foreground">{product.orderNumber}</p>
        <h3 className="text-base break-keep">{product.name}</h3>
        <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-2 text-xs [&_dt]:text-muted-foreground">
          <dt>이용권 번호</dt><dd>{product.code}</dd>
          <dt>구매확정일</dt><dd>{product.confirmedAt}</dd>
          <dt>보유수량</dt><dd>{product.quantity}</dd>
        </dl>
      </div>
    </li>
  );
}

/**
 * 주문/결제 내역. 회원(SC-ORD-J010000)은 프로필과 안내 띠가 있고, 비회원(SC-ORD-K010000)은 조회한 주문만 보입니다.
 * 이미 쓴 주문은 결제취소 대신 고객센터 문의하기가 나옵니다.
 */
export function HistoryScreen({ member, notice, groups, nav, onReceipt, onCancel, onInquiry, className }: {
  member?: { name: string; email: string };
  notice?: ReactNode;
  groups: OrderGroup[];
  nav?: SalesNavigation;
  onReceipt?: (id: string) => void;
  onCancel?: (id: string) => void;
  onInquiry?: (id: string) => void;
  className?: string;
}) {
  return (
    <SalesLayout className={className} title="주문/결제 내역" nav={nav} notice={notice && <SalesNotice>{notice}</SalesNotice>}>
      {member && (
        <section aria-label="회원 정보" className="flex items-center gap-2 rounded-md bg-card p-5 leading-normal">
          <LoungeIcon name="avatar-small" size={48} className="shrink-0 rounded-full bg-contain" aria-hidden />
          <p className="min-w-0"><span className="block text-base">{member.name}</span><span className="block truncate text-sm text-muted-foreground">{member.email}</span></p>
        </section>
      )}
      {groups.length === 0 && (
        <section className="grid min-h-112 place-content-center justify-items-center gap-6 rounded-md bg-card p-5 text-center">
          <h2 className="text-base leading-normal font-bold">구매한 이용권이 없어요!</h2>
          <button type="button" onClick={nav?.onHome} className="flex items-center gap-1 rounded-sm text-sm leading-normal outline-none focus-visible:ring-2 focus-visible:ring-ring"><span className="underline underline-offset-4">메인으로 이동하기</span><LoungeIcon name="chevron-right" size={16} /></button>
        </section>
      )}
      {groups.map(({ id, used, products, amounts, method, total }, index) => (
        <div key={id} className={index > 0 ? "flex flex-col gap-9 border-t pt-9" : "flex flex-col gap-9"}>
          <SalesCard title={`주문 상품 (${used ? "사용" : "미사용"} ${products.length})`} collapsible><ul className="divide-y">{products.map((product) => <OrderedProductRow key={product.id} product={product} used={used} />)}</ul></SalesCard>
          <SalesSection title="결제정보">
            <SalesSummary items={amounts} totalLabel="결제 금액" total={total} method={method}>
              <SalesActions className="mt-4"><Button variant="secondary" onClick={() => onReceipt?.(id)}>구매영수증</Button>{used ? <Button onClick={() => onInquiry?.(id)}>고객센터 문의하기</Button> : <Button onClick={() => onCancel?.(id)}>결제취소</Button>}</SalesActions>
            </SalesSummary>
          </SalesSection>
        </div>
      ))}
    </SalesLayout>
  );
}
