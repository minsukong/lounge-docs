"use client";

import type { ReactNode } from "react";
import { Swiper, SwiperContent, SwiperSlide, useSwiper } from "./swiper";
import { LoungeIcon } from "./icon";
import { Indicator } from "./indicator";
import { Banner, BannerArtwork } from "./banner";
import { Button } from "./button";
import { Heading, type HeadingLevel } from "../lib/heading";
import { cn } from "../lib/utils";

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
export type Journey = {
  passenger: string;
  passLabel?: string;
  countdown?: string;
  date: string;
  flight: string;
  from: string;
  to: string;
  details?: { label: string; value: string }[];
  /** 출발 당일이면 "today"(Figma 출발 당일: 주황 journey-today). 기본은 항공편 등록 후 ~ 출발 전날(primary). */
  tone?: "default" | "today";
};

function CardCollection({
  cards,
  onAddCard,
  headingLevel,
}: {
  cards: RegisteredCard[];
  onAddCard?: () => void;
  headingLevel: HeadingLevel;
}) {
  const cardHeading = Math.min(headingLevel + 1, 6) as HeadingLevel;
  return (
    <section aria-label="내 카드" className="grid gap-4">
      <header className="flex items-center justify-between">
        <Heading level={headingLevel} className="text-lg font-bold">내 카드</Heading>
        <button
          type="button"
          className="inline-flex items-center gap-1 text-sm font-medium"
          onClick={onAddCard}
        >
          <LoungeIcon name="plus" size={16} />
          카드등록
        </button>
      </header>
      {/* 카드가 한 장씩 맞춰 멈추는 넘기기 목록(공통 Swiper). 다음 카드가 살짝 보이도록 카드 폭을 18.75rem(최대 94%)로 둡니다.
          처음과 끝은 본문 여백에 맞춰 멈추고, 넘기는 동안에는 양옆 카드가 화면 끝까지 보이고, 남은 쪽 끝은 흰색으로 흐려집니다(Swiper bleed·fade). */}
      <Swiper fade bleed opts={{ align: "start", containScroll: "trimSnaps" }} aria-label="등록한 카드" className="grid min-w-0 gap-4">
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
                    <Heading level={cardHeading} className="text-base leading-[1.2] font-medium">{c.name}</Heading>
                    {(c.allowance || c.uses) && (
                      <p className="flex flex-wrap gap-x-2 text-sm">
                        {c.allowance && <span>{c.allowance}</span>}
                        {c.uses && <span className="text-info">{c.uses}</span>}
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

function EsimSummary({ data, headingLevel }: { data: EsimDetails; headingLevel: HeadingLevel }) {
  return (
    <article className="grid min-h-[7.1875rem] gap-4 rounded-md border bg-card px-5 py-4">
      <header className="flex items-center justify-between gap-2">
        <Heading level={headingLevel} className="text-base font-bold">{data.title}</Heading>
        {data.onRefresh ? (
          <button
            type="button"
            aria-label="잔여 데이터 새로고침"
            onClick={data.onRefresh}
            className="flex items-center gap-1 text-xs text-bottom-menu-foreground"
          >
            {data.updated}
            <LoungeIcon name="rotate-ccw" size={14} />
          </button>
        ) : (
          <small>{data.updated}</small>
        )}
      </header>
      {/* 브라우저 기본 progress는 색을 바꿀 수 없어(Safari·Chrome 제각각) 막대를 직접 그립니다. */}
      <div
        role="progressbar"
        aria-label="잔여 데이터"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(Math.max(0, Math.min(data.fraction, 1)) * 100)}
        className="h-2 w-full overflow-hidden rounded-full bg-muted"
      >
        <div className="h-full rounded-full bg-primary" style={{ width: `${Math.max(0, Math.min(data.fraction, 1)) * 100}%` }} />
      </div>
      <div className="flex justify-between text-sm">
        <strong>{data.remaining}</strong>
        <span className="text-bottom-menu-foreground">{data.total}</span>
      </div>
    </article>
  );
}

/** 탑승권. 본문과 아래 정보 칸이 점선 절취선과 둥근 모서리로 나뉜 티켓 모양입니다(홈, 이용권 QR 화면에서 함께 씁니다). */
export function BoardingPass({ journey }: { journey: Journey }) {
  return (
    <article
      data-tone={journey.tone ?? "default"}
      className="group/journey min-h-[11.0625rem] text-card-foreground [--journey-color:var(--primary)] data-[tone=today]:[--journey-color:var(--journey-today)]"
    >
      <header className="flex h-8 items-center justify-between rounded-t-md bg-(--journey-color) px-5 text-sm text-primary-foreground">
        <b>{journey.passenger}</b>{journey.passLabel ?? "탑승권"}
      </header>
      <div className={cn("grid gap-4 rounded-b-md border border-t-0 border-muted-foreground/65 bg-card px-5 py-4", journey.details && "[border-bottom-style:dashed]")}>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          {journey.countdown && (
            <span className="inline-flex h-6 items-center rounded-full bg-(--journey-color) px-2 text-xs font-bold text-primary-foreground">
              {journey.countdown}
            </span>
          )}
          {journey.date}
          <b className="ml-auto inline-flex h-6 items-center rounded-sm border border-(--journey-color) px-2 text-xs text-(--journey-color)">
            {journey.flight}
          </b>
        </div>
        <div className="flex items-center justify-around gap-2 text-lg font-bold">
          {journey.from}
          <LoungeIcon name="boarding-plane" className="size-5 text-(--journey-color)" />
          {journey.to}
        </div>
      </div>
      {journey.details && (
        <dl className="flex min-h-10 flex-wrap items-center justify-between gap-y-1 rounded-md border border-t-transparent border-muted-foreground/65 bg-card px-5 py-2 text-sm">
          {journey.details.map(({ label, value }, index) => (
            <div key={label} className="flex gap-1">
              <dt className="flex items-center gap-1 text-xs text-bottom-menu-foreground">{index > 0 && <LoungeIcon name="chevron-right" aria-hidden size={12} />}{label}</dt>
              <dd className="font-medium">{value}</dd>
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
  headingLevel = 3,
}: {
  card?: string;
  cards?: RegisteredCard[];
  esim?: string | EsimDetails;
  journey?: string | Journey;
  onAddCard?: () => void;
  onDiscoverCards?: () => void;
  /** 항공편 등록 안내 버튼 동작. 등록한 여정도 없고 이 값도 없으면(비로그인 등) 항공편 영역을 그리지 않습니다. */
  onAddJourney?: () => void;
  /** 영역 제목(내 카드·eSIM) 수준. 화면 본문 바로 아래면 2, 기본 3. */
  headingLevel?: HeadingLevel;
}) {
  const registeredCards = cards ?? (card ? [{ id: card, name: card }] : []);
  return (
    <section aria-label="나의 여행" className="grid min-w-0 gap-9">
      {registeredCards.length ? (
        <CardCollection cards={registeredCards} onAddCard={onAddCard} headingLevel={headingLevel} />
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
          <Heading level={headingLevel} className="font-bold">더라운지 eSIM</Heading>
          {esim}
        </section>
      ) : (
        esim && <EsimSummary data={esim} headingLevel={headingLevel} />
      )}
      {typeof journey === "object" ? (
        <BoardingPass journey={journey} />
      ) : journey ? (
        <article className="rounded-md border bg-card p-5">
          <Heading level={headingLevel} className="text-sm font-bold">탑승권</Heading>
          {journey}
        </article>
      ) : (
        onAddJourney && <button
          type="button"
          onClick={onAddJourney}
          className="flex min-h-[9.375rem] items-center justify-between gap-2 rounded-md bg-muted/50 p-5 text-left"
        >
          <span className="flex min-w-0 flex-col gap-3 text-base">
            <span>항공편 등록하시면,</span>
            <span>
              <b className="tracking-tight whitespace-nowrap @max-[22.5rem]:text-sm">체크인카운터 · 출국장 · 탑승구</b>
              <br />
              탑승시작, 파이널콜 등<br />
              항공정보를 알려드려요.
            </span>
          </span>
          <span aria-hidden className="-mr-2 aspect-square w-[min(30%,5.5rem)] shrink-0 bg-contain bg-center bg-no-repeat"
            style={{backgroundImage: `url("${new URL("./assets/journey-pass.png", import.meta.url).href}")`}}
          />
        </button>
      )}
    </section>
  );
}
