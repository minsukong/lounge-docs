import { AffiliateCardBadge, AffiliateCardInfo } from "@lounge/ui/affiliate-card";
import { AgreementCheck } from "@lounge/ui/agreement-list";
import { Button } from "@lounge/ui/button";
import { EmptyHeader } from "@lounge/ui/empty";
import { LoungeIcon } from "@lounge/ui/icon";
import { Snackbar } from "@lounge/ui/toast";
import { SubLayout } from "../../components/layout/sub-layout";
import type { AffiliateCard } from "./affiliate-card.types";

export type ManagedCard = AffiliateCard & {
  primary?: boolean;
  /** 간편결제로 결제할 수 있는 카드 */
  simplePay?: boolean;
  passSummary: string;
  usageSummary: string;
};

/** 제휴카드 관리(J-1, J-2, J-5, J-6). 대표카드는 한 장만 고를 수 있습니다. */
export function ManageScreen({ cards, message, onBack, onAdd, onDelete, onSetPrimary, onHistory, className }: {
  cards: ManagedCard[];
  message?: string;
  onBack?: () => void;
  onAdd?: () => void;
  onDelete?: (id: string) => void;
  onSetPrimary?: (id: string) => void;
  onHistory?: (id: string) => void;
  className?: string;
}) {
  const layout = { className, title: "제휴카드 관리", onBack: onBack ?? (() => {}) };
  if (!cards.length) {
    return (
      <SubLayout {...layout}>
        <div className="grid flex-1 place-content-center justify-items-center gap-4 text-center">
          <EmptyHeader size="page" headingLevel={2} icon={<LoungeIcon name="circle-alert" />} title="등록된 제휴카드가 없어요">{"제휴카드를 등록하면\n라운지 이용권을 받을 수 있어요"}</EmptyHeader>
          <Button size="sm" onClick={onAdd}>제휴카드 등록</Button>
        </div>
      </SubLayout>
    );
  }
  const primary = cards.find((card) => card.primary);
  return (
    <SubLayout {...layout} flush notice={message && <Snackbar status="success">{message}</Snackbar>}>
      <div className="grid gap-4 bg-sidebar px-(--fluid-gutter) py-5 leading-normal">
        <button type="button" onClick={onAdd} className="pressable flex items-center gap-3 rounded-md border bg-card p-4 pl-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span aria-hidden className="grid h-12 w-18 shrink-0 place-items-center rounded-sm bg-primary-hover text-primary"><LoungeIcon name="plus" size={20} /></span>
          <span><strong className="block text-base">신규카드를 추가해주세요</strong><span className="inline-flex items-center text-sm text-primary">제휴카드 찾기<LoungeIcon name="chevron-right" size={14} /></span></span>
        </button>
        {primary && (
          <section className="relative overflow-hidden rounded-md bg-background px-5 py-4 before:absolute before:inset-0 before:bg-primary/20 [&>*]:relative">
            <p className="flex justify-between gap-2 text-xs"><strong className="text-primary">일반결제 대표카드</strong><span>1개만 설정 가능</span></p>
            <h2 className="mt-1 text-base font-bold">{primary.name}</h2>
            <p className="text-sm">{primary.detail}</p>
            <p className="mt-1 text-xs text-bottom-menu-foreground">일반결제 시 이 카드가 먼저 선택돼요.</p>
          </section>
        )}
      </div>
      <ul aria-label="등록한 제휴카드" className="grid gap-4 px-(--fluid-gutter) py-5 @min-[48rem]:grid-cols-2">
        {cards.map((card) => (
          <li key={card.id} className="grid content-start gap-3 rounded-md border bg-card p-5 text-sm leading-normal @max-[22.5rem]:p-4">
            <div className="flex min-h-5 flex-wrap items-center gap-x-4 gap-y-1">
              <span className="mr-auto flex gap-1">{card.simplePay && <AffiliateCardBadge kind="simple-pay" />}{card.primary && <AffiliateCardBadge kind="primary" />}</span>
              {!card.primary && <AgreementCheck label="대표카드로 설정" checked={false} onChange={() => onSetPrimary?.(card.id)} className="min-h-0 flex-none gap-1 font-medium" />}
              <button type="button" aria-label={card.name + " 카드삭제"} onClick={() => onDelete?.(card.id)} className="rounded-sm font-medium underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring">카드삭제</button>
            </div>
            <AffiliateCardInfo image={card.image} name={card.name} detail={card.detail}>
              {card.simplePay && <p className="flex items-center gap-1 text-info"><LoungeIcon name="info" size={16} className="shrink-0" />결제 시 간편결제로 결제할 수 있어요</p>}
            </AffiliateCardInfo>
            <p className="flex justify-between gap-2 rounded-sm bg-sidebar px-3 py-2.5 text-xs"><span className="text-bottom-menu-foreground">{card.passSummary}</span><span className="font-medium">{card.usageSummary}</span></p>
            <div className="border-t pt-2"><Button variant="outline" className="w-full" onClick={() => onHistory?.(card.id)}>이용권 발급 내역</Button></div>
          </li>
        ))}
      </ul>
    </SubLayout>
  );
}
