import { DescriptionList, type DescriptionItem } from "@lounge/ui/description-list";
import { DrawerSheet } from "@lounge/ui/drawer";
import { cn } from "@lounge/ui/utils";
import { SalesLayout, SaveImageButton, type SalesNavigation } from "./sales-layout";

export type Receipt = {
  order: DescriptionItem[];
  amounts: DescriptionItem[];
  total: string;
  extra: DescriptionItem[];
  payment: DescriptionItem[];
};

function ReceiptSection({ title, card, children }: { title: string; card: boolean; children: React.ReactNode }) {
  return <section className={cn("leading-normal [&_dt]:text-foreground", card && "rounded-md bg-card p-5")}><h2 className="border-b-2 border-foreground pb-3 text-lg font-bold">{title}</h2>{children}</section>;
}

function ReceiptContent({ receipt, card = false, onSave }: { receipt: Receipt; card?: boolean; onSave?: () => void }) {
  const block = "border-b py-4";
  return (
    <div className="flex flex-col gap-9">
      <div className="flex flex-col gap-4">
        <SaveImageButton onClick={onSave} />
        <ReceiptSection title="구매 정보" card={card}>
          <DescriptionList className={cn(block, "text-base")} items={receipt.order} />
          <DescriptionList className={block} items={receipt.amounts} />
          <div className={block}>
            <p className="mb-2 flex items-center justify-between gap-3 font-bold"><span className="text-sm">결제 금액</span><span className="text-lg">{receipt.total}</span></p>
            <DescriptionList items={receipt.extra} />
          </div>
        </ReceiptSection>
      </div>
      <ReceiptSection title="결제 내역" card={card}><DescriptionList className={block} items={receipt.payment} /></ReceiptSection>
    </div>
  );
}

/** 구매영수증 시트(회원 주문 내역에서 엽니다) */
export function ReceiptSheet({ open, receipt, onClose, onSave }: { open: boolean; receipt: Receipt; onClose: () => void; onSave?: () => void }) {
  return <DrawerSheet open={open} onClose={onClose} title={<span className="sr-only">구매영수증</span>} className="[&_header]:absolute"><ReceiptContent receipt={receipt} onSave={onSave} /></DrawerSheet>;
}

/** 구매영수증 화면 */
export function ReceiptScreen({ receipt, nav, onSave, className }: { receipt: Receipt; nav?: SalesNavigation; onSave?: () => void; className?: string }) {
  return <SalesLayout className={className} title="주문/결제 내역" nav={nav}><ReceiptContent receipt={receipt} card onSave={onSave} /></SalesLayout>;
}
