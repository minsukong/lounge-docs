"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { AffiliateCardBadge, AffiliateCardPlate } from "@lounge/ui/affiliate-card";
import { BulletList } from "@lounge/ui/bullet-list";
import { LoungeIcon } from "@lounge/ui/icon";
import { PassCard } from "@lounge/ui/pass";
import { Snackbar } from "@lounge/ui/toast";
import { cn } from "@lounge/ui/utils";
import { SubLayout } from "../../components/layout/sub-layout";
import type { MyCard } from "./affiliate-card.types";
import flip from "./card-flip.module.css";
import { useCardSwipe } from "./use-card-swipe";

/** 카드 간격 ÷ 카드 폭, 옆 카드 크기(시안: 폭 230px, 간격 212px, 옆 카드 170px) */
const STEP = 212 / 230;
const SIDE_SCALE = 170 / 230;
/** 가운데 있으면 1, 한 장 이상 떨어지면 0 */
const emphasisOf = (distance: number) => 1 - Math.min(1, Math.abs(distance));

/** 위치 값 하나로 카드·점·이름·이용권을 함께 옮깁니다. 첫 화면은 style로, 움직일 때는 요소에 바로 칠합니다. */
const frames = {
  card: (distance: number) => ({ transform: `translate3d(${distance * STEP * 100}%, 0, 0) scale(${SIDE_SCALE + (1 - SIDE_SCALE) * emphasisOf(distance)})`, zIndex: `${Math.round(emphasisOf(distance) * 10)}` }),
  badges: (distance: number) => ({ opacity: `${emphasisOf(distance)}` }),
  dot: (distance: number) => ({ width: `${0.375 + 0.75 * emphasisOf(distance)}rem` }),
  dotFill: (distance: number) => ({ opacity: `${emphasisOf(distance)}` }),
  info: (distance: number, step: number) => ({ transform: `translate3d(${distance * step}px, 0, 0)`, opacity: `${emphasisOf(distance)}`, visibility: emphasisOf(distance) ? "visible" : "hidden" }),
  passes: (distance: number) => ({ transform: `translate3d(${distance * 100}%, 0, 0)`, opacity: `${emphasisOf(distance)}`, visibility: emphasisOf(distance) ? "visible" : "hidden" }),
} satisfies Record<string, (distance: number, step: number) => Partial<Record<"transform" | "zIndex" | "opacity" | "width" | "visibility", string>>>;
type Part = keyof typeof frames;

/**
 * 내 카드(H-3~H-6, I-1, I-7). 등록한 카드를 넘겨 보고 그 카드의 혜택 이용권을 받거나 QR을 엽니다.
 * 카드를 밀면 이름·이용권이 손가락을 따라 함께 넘어가고, 가운데 카드를 누르면 뒤집혀 혜택 요약이 보입니다(Figma 8944:19426).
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
  const root = useRef<HTMLDivElement>(null);
  const deck = useRef<HTMLDivElement>(null);
  const [start] = useState(() => Math.min(Math.max(0, initialCard), Math.max(0, cards.length - 1)));
  const [flippedId, setFlippedId] = useState(defaultFlipped ? cards[start]?.id : undefined);
  const step = () => (deck.current?.offsetWidth || 230) * STEP;
  const { index, select, selectByKey, handlers } = useCardSwipe({
    count: cards.length, initial: start, step,
    onFrame: (position) => {
      const distance = step();
      root.current?.querySelectorAll<HTMLElement>("[data-part]").forEach((element) => {
        Object.assign(element.style, frames[element.dataset.part as Part](Number(element.dataset.index) - position, distance));
      });
    },
  });
  const part = (name: Part, position: number) => ({ "data-part": name, "data-index": position, style: frames[name](position - start, 0) as CSSProperties });
  const card = cards[index] ?? cards[0];
  if (!card) return null;
  // 넘기면 뒤집은 카드는 앞면으로 돌아갑니다.
  if (flippedId && flippedId !== card.id) setFlippedId(undefined);

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    const next = selectByKey(event);
    if (next !== undefined) deck.current?.querySelectorAll("button")[next]?.focus({ preventScroll: true });
  }

  return (
    <SubLayout
      className={className} title="내 카드" onBack={onBack ?? (() => {})} flush
      action={<button type="button" onClick={onManage} className="inline-flex items-center gap-1 rounded-sm text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"><LoungeIcon name="credit-card" strokeWidth={1.5} />카드 관리</button>}
      notice={message && <Snackbar status="success">{message}</Snackbar>}
    >
      <div ref={root} className="flex flex-1 flex-col">
        <section aria-label="등록한 카드" aria-roledescription="캐러셀" {...handlers} onKeyDown={onKeyDown}
          className="cursor-grab touch-pan-y overflow-hidden bg-sidebar py-6 select-none active:cursor-grabbing">
          <div ref={deck} className="relative mx-auto aspect-[230/145] w-[61.333%] max-w-80">
            {cards.map((item, position) => {
              const active = position === index;
              const flipped = active && flippedId === item.id;
              return (
                <div key={item.id} {...part("card", position)} className="absolute inset-0 will-change-transform">
                  <button type="button" aria-current={active || undefined}
                    aria-label={!active ? `${item.name} 보기` : item.backSummary ? `${item.name} ${flipped ? "카드 앞면 보기" : "혜택 요약 보기"}` : item.name}
                    onClick={() => (active ? item.backSummary && setFlippedId(flipped ? undefined : item.id) : select(position))}
                    className={cn(flip.scene, "block w-full cursor-[inherit] rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-ring")}>
                    <span className={cn(flip.flip, flipped && flip.flipped)}>
                      <span aria-hidden={flipped} className={cn(flip.face, "relative block")}>
                        <AffiliateCardPlate src={item.wideImage ?? item.image} orientation="landscape" />
                        <span {...part("badges", position)} className="absolute top-2 left-2 flex gap-1">
                          {item.simplePay && <AffiliateCardBadge kind={item.simplePay === "ready" ? "simple-pay" : "reregister"} />}
                          {item.primary && <AffiliateCardBadge kind="primary" />}
                        </span>
                      </span>
                      {item.backSummary && <CardBack items={item.backSummary} hidden={!flipped} />}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
          {cards.length > 1 && (
            <div aria-hidden className="mt-3 flex h-1.5 justify-center gap-2">
              {cards.map((item, position) => (
                <span key={item.id} {...part("dot", position)} className="relative overflow-hidden rounded-full bg-muted-foreground/50">
                  <span {...part("dotFill", position)} className="absolute inset-0 rounded-full bg-foreground" />
                </span>
              ))}
            </div>
          )}
          <p role="status" className="sr-only">{`${index + 1} / ${cards.length}, ${card.name}`}</p>
          <div className="mt-4 grid">
            {cards.map((item, position) => (
              <div key={item.id} {...part("info", position)} aria-hidden={position !== index}
                className={cn("col-start-1 row-start-1 min-w-0 px-9 text-center will-change-transform", position !== index && "pointer-events-none")}>
                <h2 className="text-lg leading-tight font-bold break-keep">{item.name}</h2>
                <p className="mt-1 text-sm leading-normal tabular-nums">{item.maskedNumber}</p>
                {item.simplePay === "ready" && !item.paymentIssue && <p className="mt-1 flex min-h-8 items-center justify-center gap-1 text-sm text-bottom-menu-foreground"><LoungeIcon name="info" size={16} />결제 시 간편결제로 결제할 수 있어요</p>}
                {item.paymentIssue && (
                  <p className="mt-1 flex min-h-8 flex-wrap items-center justify-center gap-1 text-sm text-destructive">
                    <LoungeIcon name="info" size={16} />{item.paymentIssue}
                    <button type="button" onClick={() => onReregister?.(item.id)} className="ml-2 rounded-sm font-medium underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring">재등록하기</button>
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
        {/* 고른 카드의 이용권만 자리를 차지하고, 옆 카드 이용권은 넘기는 동안 겹쳐 지나갑니다. */}
        <section aria-label="카드 혜택 이용권" className="relative flex flex-1 flex-col overflow-hidden">
          {cards.map((item, position) => (
            <div key={item.id} {...part("passes", position)} aria-hidden={position !== index}
              className={cn("grid content-start gap-2 px-(--fluid-gutter) py-5 will-change-transform", position === index ? "flex-1" : "pointer-events-none absolute inset-x-0 top-0 min-h-full")}>
              {item.passes.length > 0
                ? item.passes.map((pass) => <PassCard key={pass.id} {...pass} selected={position === index && pass.id === selectedPassId} onClick={() => onPass?.(item.id, pass.id)} />)
                : <p className="flex flex-col items-center justify-center gap-4 self-center py-10 text-base leading-normal text-muted-foreground"><EmptyPassIcon />받을 수 있는 이용권이 없어요.</p>}
            </div>
          ))}
        </section>
      </div>
      {card.notices && (
        <section className="bg-primary-hover px-(--fluid-gutter) py-5 leading-normal">
          <h2 className="mb-2 text-base font-bold">혜택 안내</h2>
          <BulletList items={card.notices} className="text-bottom-menu-foreground" />
          {card.noticeWarning && <p className="mt-2 text-xs text-destructive">* {card.noticeWarning}</p>}
        </section>
      )}
    </SubLayout>
  );
}

function CardBack({ items, hidden }: { items: string[]; hidden: boolean }) {
  return (
    <span aria-hidden={hidden} className={cn(flip.face, flip.back, "flex flex-col overflow-hidden rounded-md bg-[#333d4b] pt-[14.9%] pr-2 pl-[15.9%] text-[0.6875rem] leading-normal text-white")}>
      <strong className="mb-2">카드 혜택 안내</strong>
      {items.map((item) => <span key={item}>· {item}</span>)}
    </span>
  );
}

function EmptyPassIcon() {
  return (
    <svg aria-hidden width="48" height="48" viewBox="0 0 48 48" fill="none" className="rounded-full">
      <path d="M0 0h48v48H0z" className="fill-input" />
      <rect x="9" y="12" width="30" height="37" rx="2.5" className="fill-background" />
      <path d="M15 21h7M15 27h18M15 32h18M15 37h18" strokeWidth="2.5" strokeLinecap="round" className="stroke-input" />
      <circle cx="32.8" cy="27.4" r="8.9" strokeWidth="2.4" className="fill-background stroke-primary" />
      <path d="m39.5 34 5.3 5.2" strokeWidth="2.2" strokeLinecap="round" className="stroke-primary" />
    </svg>
  );
}
