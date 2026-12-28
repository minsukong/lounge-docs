"use client";

import { useEffect, useState } from "react";
import { AffiliateCardBadge, AffiliateCardPlate } from "@lounge/ui/affiliate-card";
import { BulletList } from "@lounge/ui/bullet-list";
import { LoungeIcon } from "@lounge/ui/icon";
import { Indicator } from "@lounge/ui/indicator";
import { PassCard } from "@lounge/ui/pass";
import { Swiper, SwiperContent, SwiperSlide, type SwiperApi } from "@lounge/ui/swiper";
import { Snackbar } from "@lounge/ui/toast";
import { cn } from "@lounge/ui/utils";
import { SubLayout } from "../../components/layout/sub-layout";
import type { MyCard } from "./affiliate-card.types";

/**
 * 내 카드(H-3~H-6, I-1, I-7). 등록한 카드를 넘겨 보고 그 카드의 혜택 이용권을 받거나 QR을 엽니다.
 * 제휴카드 등록 직후와 마이페이지 > 내 카드가 같은 화면을 씁니다.
 */
export function MyCardsScreen({ cards, initialCard = 0, selectedPassId, flipped: defaultFlipped = false, message, onBack, onManage, onReregister, onPass, className }: {
  cards: MyCard[];
  initialCard?: number;
  selectedPassId?: string;
  /** 카드 뒷면(혜택 요약)을 먼저 보여 줄지 */
  flipped?: boolean;
  /** 아래에 띄우는 완료 안내 */
  message?: string;
  onBack?: () => void;
  onManage?: () => void;
  onReregister?: (cardId: string) => void;
  onPass?: (cardId: string, passId: string) => void;
  className?: string;
}) {
  const [api, setApi] = useState<SwiperApi>();
  const [index, setIndex] = useState(initialCard);
  const [flipped, setFlipped] = useState(defaultFlipped);
  useEffect(() => {
    if (!api) return;
    const onSelect = () => { setIndex(api.selectedScrollSnap()); setFlipped(false); };
    api.on("select", onSelect);
    return () => { api.off("select", onSelect); };
  }, [api]);
  const card = cards[index] ?? cards[0];
  if (!card) return null;
  return (
    <SubLayout
      className={className} title="내 카드" onBack={onBack ?? (() => {})} flush
      action={<button type="button" onClick={onManage} className="inline-flex items-center gap-1 rounded-sm text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"><LoungeIcon name="credit-card" strokeWidth={1.5} />카드 관리</button>}
      notice={message && <Snackbar status="success">{message}</Snackbar>}
    >
      <section aria-label="등록한 카드" className="grid gap-4 overflow-x-clip bg-sidebar py-6">
        <Swiper setApi={setApi} opts={{ align: "center", startIndex: initialCard }} aria-label="카드 넘기기" className="mx-auto w-full max-w-lg">
          <SwiperContent className="ml-0 items-center">
            {cards.map((item, position) => {
              const active = position === index;
              return (
                <SwiperSlide key={item.id} aria-label={`${position + 1} / ${cards.length}`} className="basis-[66%] px-1 pl-1">
                  <button type="button" aria-label={active ? `${item.name} ${flipped ? "카드 앞면 보기" : "혜택 요약 보기"}` : `${item.name} 보기`}
                    onClick={() => (active ? item.backSummary && setFlipped(!flipped) : api?.scrollTo(position))}
                    className={cn("relative block w-full rounded-md text-left outline-none transition-transform duration-(--motion-duration-base) focus-visible:ring-2 focus-visible:ring-ring", !active && "scale-[0.76]", position < index && !active && "origin-right", position > index && "origin-left")}>
                    {active && flipped && item.backSummary ? <CardBack items={item.backSummary} /> : <AffiliateCardPlate src={item.wideImage ?? item.image} orientation="landscape" />}
                    {active && !flipped && (
                      <span className="absolute top-2 left-2 flex gap-1">
                        {item.simplePay && <AffiliateCardBadge kind={item.simplePay === "ready" ? "simple-pay" : "reregister"} />}
                        {item.primary && <AffiliateCardBadge kind="primary" />}
                      </span>
                    )}
                  </button>
                </SwiperSlide>
              );
            })}
          </SwiperContent>
          {cards.length > 1 && <div className="mt-3 flex justify-center"><Indicator dots current={index + 1} total={cards.length} /></div>}
        </Swiper>
        <div className="px-(--fluid-gutter) text-center leading-normal">
          <h2 className="text-lg font-bold">{card.name}</h2>
          <p className="text-sm font-medium tabular-nums">{card.maskedNumber}</p>
          {card.simplePay === "ready" && !card.paymentIssue && <p className="mt-2 flex items-center justify-center gap-1 text-sm text-bottom-menu-foreground"><LoungeIcon name="info" size={16} />결제 시 간편결제로 결제할 수 있어요</p>}
          {card.paymentIssue && (
            <p className="mt-2 flex flex-wrap items-center justify-center gap-1 text-sm text-destructive">
              <LoungeIcon name="info" size={16} />{card.paymentIssue}
              <button type="button" onClick={() => onReregister?.(card.id)} className="ml-2 rounded-sm font-medium underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring">재등록하기</button>
            </p>
          )}
        </div>
      </section>
      <section aria-label="카드 혜택 이용권" className="grid gap-2 px-(--fluid-gutter) py-5">
        {card.passes.map((pass) => <PassCard key={pass.id} {...pass} selected={pass.id === selectedPassId} onClick={() => onPass?.(card.id, pass.id)} />)}
      </section>
      {card.notices && (
        <section className="mt-auto bg-primary-hover px-(--fluid-gutter) py-5 leading-normal">
          <h2 className="mb-2 text-base font-bold">혜택 안내</h2>
          <BulletList items={card.notices} className="text-bottom-menu-foreground" />
          {card.noticeWarning && <p className="mt-2 text-xs text-destructive">* {card.noticeWarning}</p>}
        </section>
      )}
    </SubLayout>
  );
}

function CardBack({ items }: { items: string[] }) {
  return (
    <span className="grid aspect-[230/145] w-full place-content-center gap-1 rounded-md bg-[#333d4b] p-3 text-[0.6875rem] leading-normal text-white">
      <strong className="mb-1">카드 혜택 안내</strong>
      {items.map((item) => <span key={item}>· {item}</span>)}
    </span>
  );
}
