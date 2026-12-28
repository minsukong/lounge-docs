"use client";

import { useId, useState } from "react";
import { AffiliateCardInfo } from "@lounge/ui/affiliate-card";
import { Alert } from "@lounge/ui/alert";
import { BannerSlide, BannerSwiper, type BannerSlideProps } from "@lounge/ui/banner";
import { BulletList } from "@lounge/ui/bullet-list";
import { Button } from "@lounge/ui/button";
import { DrawerSheet } from "@lounge/ui/drawer";
import { EmptyHeader } from "@lounge/ui/empty";
import { HeaderAction } from "@lounge/ui/header";
import { LoungeIcon } from "@lounge/ui/icon";
import { InputGroup } from "@lounge/ui/input-group";
import { RadioGroup } from "@lounge/ui/radio-group";
import { ToggleChips } from "@lounge/ui/toggle-group";
import { cn } from "@lounge/ui/utils";
import { SubLayout } from "../../components/layout/sub-layout";
import { SearchFilters, type CardFilterValue } from "./search-filters";

export type SearchCard = { id: string; image: string; name: string; fee: string; type: string; benefits: string[]; note?: string };
/** 정렬 기준(기획서 FO-PLC-A010018). 처음 값은 최근 등록 순입니다. */
const sortOptions = [{ value: "recent", label: "최근 등록 순" }, { value: "fee", label: "연회비 낮은 순" }] as const;
export type CardSort = (typeof sortOptions)[number]["value"];
const quickTags = ["#연회비 무료", "#동반자 제공", "#무제한", "#발급 즉시 이용"];

/**
 * 제휴카드 검색(배너·검색·상세검색·결과). 검색과 조건 적용은 연동 단계에서 처리하고,
 * 여기서는 입력값을 onSearch로 넘기고 받은 결과만 보여 줍니다. 정렬을 바꾸면 onSort로 알리고,
 * 목록은 15건씩 받아 onMore(더보기)로 이어 붙입니다. 정렬을 고르는 시트 모양은 기획서에 없어 공통 시트로 만들었습니다.
 */
export function SearchScreen({ banners = [], keyword: defaultKeyword = "", filters: defaultFilters = {}, detailOpen = false, total, cards, hasMore = false, sort: defaultSort = "recent", onBack, onSearch, onSort, onMore, className }: {
  banners?: BannerSlideProps[];
  keyword?: string;
  filters?: CardFilterValue;
  detailOpen?: boolean;
  /** 검색 결과 수. 시안은 "00" 자리표시입니다. */
  total: string;
  cards: SearchCard[];
  hasMore?: boolean;
  sort?: CardSort;
  onBack?: () => void;
  onSearch?: (query: { keyword: string; tags: string[]; filters: CardFilterValue }) => void;
  onSort?: (sort: CardSort) => void;
  onMore?: () => void;
  className?: string;
}) {
  const [keyword, setKeyword] = useState(defaultKeyword);
  const [tags, setTags] = useState<string[]>([]);
  const [filters, setFilters] = useState(defaultFilters);
  const [open, setOpen] = useState(detailOpen);
  const sortName = useId();
  const [sort, setSort] = useState<CardSort>(defaultSort);
  const [sortOpen, setSortOpen] = useState(false);
  const search = () => onSearch?.({ keyword, tags, filters });
  return (
    <SubLayout className={className} title="라운지 무료이용카드 검색" onBack={onBack ?? (() => {})} action={<HeaderAction icon="search" label="검색" />} divided flush topButton>
      {banners.length > 0 && <BannerSwiper aria-label="제휴카드 이벤트">{banners.map((banner, index) => <BannerSlide key={index} {...banner} />)}</BannerSwiper>}
      <form role="search" onSubmit={(event) => { event.preventDefault(); search(); }} className={cn("grid gap-3 px-(--fluid-gutter) py-5", !open && "bg-sidebar")}>
        <InputGroup className="bg-background">
          <input aria-label="카드번호 앞 6자리 또는 카드명" placeholder="카드번호 앞 6자리 또는 카드명을 입력하세요" value={keyword} onChange={(event) => setKeyword(event.currentTarget.value)} className="placeholder:text-bottom-menu-foreground" />
          {keyword && <button type="button" aria-label="검색어 지우기" onClick={() => setKeyword("")} className="grid size-5 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"><LoungeIcon name="circle-x" className="text-muted-foreground" /></button>}
          <button type="submit" aria-label="검색" className="grid size-6 place-items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"><LoungeIcon name="search" /></button>
        </InputGroup>
        <h2 className="text-center text-lg leading-normal font-bold">나에게 맞는 카드를 찾아보세요</h2>
        {open ? <SearchFilters value={filters} onChange={setFilters} /> : (
          <ToggleChips label="추천 조건" multiple size="sm" options={quickTags} value={tags} onChange={setTags} className="flex-wrap justify-center gap-1" chipClassName="font-normal" />
        )}
        <Button type="button" variant="link" size="xs" aria-expanded={open} className="mx-auto my-2" onClick={() => setOpen(!open)}>
          {open ? "상세검색 닫기" : "상세검색 열기"}<LoungeIcon name={open ? "chevron-up" : "chevron-down"} />
        </Button>
        <div className="grid grid-cols-2 gap-2">
          <Button type="button" variant="secondary" onClick={() => { setKeyword(""); setTags([]); setFilters({}); }}>초기화<LoungeIcon name="rotate-ccw" /></Button>
          <Button type="submit">조건에 맞는 카드 보기</Button>
        </div>
      </form>
      {cards.length ? (
        <section className="px-(--fluid-gutter) py-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-base leading-normal font-medium">제휴카드 총<strong className="text-primary">{total}</strong>건</h2>
            <Button variant="outline" size="icon-xs" aria-label={`정렬 바꾸기, 현재 ${sortOptions.find(({ value }) => value === sort)?.label}`} onClick={() => setSortOpen(true)}><LoungeIcon name="settings2" /></Button>
          </div>
          <Alert variant="info" className="items-center py-2">카드별 제공 혜택은 카드사 기준에 따릅니다</Alert>
          <ul className="divide-y">{cards.map((card) => <li key={card.id} className="px-3 py-7"><SearchResult card={card} /></li>)}</ul>
          {hasMore && <Button variant="link" size="xs" className="mx-auto flex" onClick={onMore}>더보기<LoungeIcon name="chevron-down" /></Button>}
        </section>
      ) : (
        <div className="grid flex-1 place-content-center px-(--fluid-gutter) py-20 text-center">
          <EmptyHeader size="page" headingLevel={2} icon={<LoungeIcon name="search" />} title="검색결과가 없습니다">{"입력하신 카드번호로 확인되는\n무료 제휴카드가 없습니다.\n카드 상품에 따라 혜택이 다를 수 있으니\n정확한 내용은 카드사에 확인해 주세요"}</EmptyHeader>
        </div>
      )}
      <DrawerSheet open={sortOpen} onClose={() => setSortOpen(false)} title="정렬">
        <RadioGroup name={sortName} label="정렬" hideLabel options={[...sortOptions]} value={sort} onChange={(value) => { const next = value as CardSort; setSort(next); setSortOpen(false); onSort?.(next); }} />
      </DrawerSheet>
    </SubLayout>
  );
}

function SearchResult({ card }: { card: SearchCard }) {
  return (
    <article>
      <AffiliateCardInfo image={card.image} name={card.name} detail={card.fee}><p className="text-bottom-menu-foreground">{card.type}</p></AffiliateCardInfo>
      <BulletList className="mt-3 gap-1" items={card.benefits} />
      {card.note && <p className="pl-4 text-sm leading-normal">{card.note}</p>}
    </article>
  );
}
