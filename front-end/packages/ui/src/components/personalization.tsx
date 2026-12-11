"use client";

import type { ReactNode } from "react";
import { Swiper, SwiperContent, SwiperSlide, useSwiper } from "./swiper";
import { LoungeIcon } from "./icon";
import { Indicator } from "./indicator";
import { Banner, BannerArtwork } from "./banner";
import { Button } from "./button";

type RegisteredCard = {
  id: string;
  name: string;
  artwork?: ReactNode;
  allowance?: string;
  uses?: string;
  action?: ReactNode;
};
type EsimDetails = {
  title: string;
  remaining: string;
  total: string;
  fraction: number;
  updated?: string;
  onRefresh?: () => void;
};
type Journey = {
  passenger: string;
  passLabel?: string;
  countdown?: string;
  date: string;
  flight: string;
  from: string;
  to: string;
  details?: { label: string; value: string }[];
};

function CardCollection({
  cards,
  onAddCard,
}: {
  cards: RegisteredCard[];
  onAddCard: () => void;
}) {
  return (
    <section aria-label="내 카드" className="grid gap-4">
      <header className="flex items-center justify-between">
        <h3 className="text-lg font-bold">내 카드</h3>
        <button
          type="button"
          className="inline-flex items-center gap-1 text-sm font-medium"
          onClick={onAddCard}
        >
          <LoungeIcon name="plus" size={16} />
          카드등록
        </button>
      </header>
      {/* 카드가 한 장씩 맞춰 멈추는 넘기기 목록(공통 Swiper). 다음 카드가 살짝 보이도록 카드 폭을 18.75rem(최대 94%)로 둡니다. */}
      <Swiper fade opts={{ align: "start", containScroll: "trimSnaps" }} aria-label="등록한 카드" className="grid gap-4">
        <SwiperContent className="-ml-3">
          {cards.map((c, index) => (
            <SwiperSlide key={c.id} aria-label={`${index + 1} / ${cards.length}`} className="w-[18.75rem] max-w-[94%] basis-auto pl-3">
              <article className="flex h-full items-center gap-3 rounded-md border bg-card p-5">
                {c.artwork && (
                  <div className="w-[4.25rem] shrink-0 [&_img]:h-[6.6875rem] [&_img]:w-full [&_img]:object-contain">
                    {c.artwork}
                  </div>
                )}
                <div className="flex min-w-0 flex-1 flex-col gap-3">
                  <div className="flex flex-col gap-1">
                    <h4 className="text-base font-medium">{c.name}</h4>
                    {(c.allowance || c.uses) && (
                      <p className="flex flex-wrap gap-x-2 text-sm">
                        {c.allowance && <span>{c.allowance}</span>}
                        {c.uses && <span className="text-primary">{c.uses}</span>}
                      </p>
                    )}
                  </div>
                  {c.action}
                </div>
              </article>
            </SwiperSlide>
          ))}
        </SwiperContent>
        {cards.length > 1 && <CardCollectionDots />}
      </Swiper>
    </section>
  );
}

function CardCollectionDots() {
  const { selectedIndex, slideCount } = useSwiper();
  return (
    <div className="flex justify-center">
      <Indicator dots current={selectedIndex + 1} total={slideCount || 1} />
    </div>
  );
}

function EsimSummary({ data }: { data: EsimDetails }) {
  return (
    <article className="grid min-h-[7.1875rem] gap-3 rounded-md border bg-card px-5 py-4">
      <header className="flex items-center justify-between gap-2">
        <h3 className="text-base font-bold">{data.title}</h3>
        {data.onRefresh ? (
          <button
            type="button"
            aria-label="잔여 데이터 새로고침"
            onClick={data.onRefresh}
            className="flex items-center gap-1 text-xs text-muted-foreground"
          >
            {data.updated}
            <LoungeIcon name="rotate-ccw" size={14} />
          </button>
        ) : (
          <small>{data.updated}</small>
        )}
      </header>
      <progress
        aria-label="잔여 데이터"
        className="h-2 w-full accent-primary"
        value={Math.max(0, Math.min(data.fraction, 1))}
        max={1}
      />
      <div className="flex justify-between text-sm">
        <strong>{data.remaining}</strong>
        {data.total}
      </div>
    </article>
  );
}

function BoardingPass({ journey }: { journey: Journey }) {
  return (
    <article className="min-h-[11.0625rem] overflow-hidden rounded-md border bg-card text-card-foreground">
      <header className="flex items-center justify-between bg-primary px-5 py-2 text-xs text-primary-foreground">
        <b>{journey.passenger}</b>{journey.passLabel ?? "탑승권"}
      </header>
      <div className="grid gap-4 px-5 py-4">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          {journey.countdown && (
            <span className="rounded-full bg-primary px-2 py-1 text-xs text-primary-foreground">
              {journey.countdown}
            </span>
          )}
          {journey.date}
          <b className="ml-auto rounded-sm border border-primary px-1.5 text-primary">
            {journey.flight}
          </b>
        </div>
        <div className="flex items-center justify-around gap-2 text-lg font-bold">
          {journey.from}
          <LoungeIcon name="boarding-plane" className="size-5" />
          {journey.to}
        </div>
      </div>
      {journey.details && (
        <dl className="flex flex-wrap justify-center gap-2 border-t border-dashed px-3 py-3 text-xs">
          {journey.details.map(({ label, value }, index) => (
            <div key={label} className="flex gap-1">
              <dt className="flex items-center gap-1 text-muted-foreground">{index > 0 && <LoungeIcon name="chevron-right" aria-hidden size={12} />}{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  );
}

export function Personalization({
  card,
  cards,
  esim,
  journey,
  onAddCard,
  onDiscoverCards,
  onAddJourney,
}: {
  card?: string;
  cards?: RegisteredCard[];
  esim?: string | EsimDetails;
  journey?: string | Journey;
  onAddCard: () => void;
  onDiscoverCards?: () => void;
  onAddJourney: () => void;
}) {
  const registeredCards = cards ?? (card ? [{ id: card, name: card }] : []);
  return (
    <section aria-label="나의 여행" className="grid min-w-0 gap-4">
      {registeredCards.length ? (
        <CardCollection cards={registeredCards} onAddCard={onAddCard} />
      ) : (
        <Banner
          variant="actions"
          artwork={<BannerArtwork kind="affiliate" />}
          actions={
            <>
              {onDiscoverCards && (
                <Button size="sm" variant="secondary" onClick={onDiscoverCards}>
                  제휴카드 알아보기
                </Button>
              )}
              <Button size="sm" onClick={onAddCard}>
                제휴카드 등록
              </Button>
            </>
          }
        >
          더라운지 <b>회원 10명 중 9명</b>은<br />
          제휴카드로 <b>라운지를 무료 이용</b>하고 있어요
        </Banner>
      )}
      {typeof esim === "string" ? (
        <section className="rounded-md border p-5">
          <h3 className="font-bold">더라운지 eSIM</h3>
          {esim}
        </section>
      ) : (
        esim && <EsimSummary data={esim} />
      )}
      {typeof journey === "object" ? (
        <BoardingPass journey={journey} />
      ) : journey ? (
        <article className="rounded-md border bg-card p-5">
          <h3 className="text-sm font-bold">탑승권</h3>
          {journey}
        </article>
      ) : (
        <button
          type="button"
          onClick={onAddJourney}
          className="flex min-h-[9.375rem] items-center justify-between gap-2 rounded-md border bg-muted/50 p-5 text-left"
        >
          <span className="flex min-w-0 flex-col gap-3 text-base">
            <span>항공편 등록하시면,</span>
            <span>
              <b>체크인카운터 · 출국장 · 탑승구</b>
              <br />
              탑승시작, 파이널콜 등<br />
              항공정보를 알려드려요.
            </span>
          </span>
          <span aria-hidden className="aspect-square w-[min(34%,6.25rem)] bg-contain bg-center bg-no-repeat"
            style={{backgroundImage: `url("${new URL("./assets/journey-pass.png", import.meta.url).href}")`}}
          />
        </button>
      )}
    </section>
  );
}
