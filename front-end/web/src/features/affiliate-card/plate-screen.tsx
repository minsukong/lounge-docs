"use client";

import { useState } from "react";
import { AffiliateCardInfo, AffiliateCardPlate } from "@lounge/ui/affiliate-card";
import { Button } from "@lounge/ui/button";
import { EmptyHeader } from "@lounge/ui/empty";
import { LoungeIcon } from "@lounge/ui/icon";
import { RadioCardGroup } from "@lounge/ui/radio-group";
import { ScreenHeading, SubLayout } from "../../components/layout/sub-layout";
import type { AffiliateCard } from "./affiliate-card.types";

export type PlateOption = AffiliateCard & { benefit: string };

/** 확인된 카드로 등록할 플레이트 고르기(G-1 여러 장, G-2 한 장, G-3 모두 등록됨) */
export function PlateScreen({ confirmed, plates, onBack, onNext, onInquiry, onRestart, onMyCards, className }: {
  /** "삼성카드 · 5363 26** **** 4321" */
  confirmed: string;
  plates: PlateOption[];
  onBack?: () => void;
  onNext?: (id: string) => void;
  onInquiry?: () => void;
  onRestart?: () => void;
  onMyCards?: () => void;
  className?: string;
}) {
  const [selected, setSelected] = useState(plates[0]?.id);
  const layout = { className, title: "제휴카드 등록", onBack: onBack ?? (() => {}) };
  if (!plates.length) {
    return (
      <SubLayout {...layout} footer={<><Button variant="secondary" size="lg" onClick={onRestart}>처음으로</Button><Button size="lg" onClick={onMyCards}>내 카드 보기</Button></>}>
        <div className="grid flex-1 place-content-center text-center">
          <EmptyHeader size="page" headingLevel={2} icon={<LoungeIcon name="credit-card" />} title="이미 등록된 카드예요">{"이 카드로 등록할 수 있는 제휴카드는\n모두 내 카드에 등록되어 있어요."}</EmptyHeader>
        </div>
      </SubLayout>
    );
  }
  const single = plates.length === 1 ? plates[0] : undefined;
  return (
    <SubLayout {...layout} footer={<Button size="lg" disabled={!selected} onClick={() => selected && onNext?.(selected)}>다음</Button>}>
      <div className="rounded-md bg-primary/20 px-5 py-4 leading-normal">
        <p className="text-xs text-bottom-menu-foreground">확인된 카드</p>
        <p className="text-sm font-bold tabular-nums">{confirmed}</p>
      </div>
      <ScreenHeading
        className="mt-4 mb-4"
        title={single ? "이 카드가 맞나요?" : "실물 카드와 같은 플레이트를 선택해주세요"}
        description={single ? "실물 카드와 플레이트가 같은지 확인해주세요." : "선택한 플레이트에 따라 받을 수 있는 혜택이 달라요."}
      />
      {single ? (
        <>
          <article className="mx-auto w-full max-w-md rounded-md border bg-card p-5 leading-normal">
            <AffiliateCardPlate src={single.wideImage ?? single.image} orientation="landscape" />
            <h3 className="mt-2 text-base font-bold">{single.name}</h3>
            <p className="text-sm text-info">{single.benefit}</p>
          </article>
          <Button variant="link" size="xs" className="mx-auto mt-5 underline underline-offset-4" onClick={onInquiry}>다른 카드예요 (1:1 문의)</Button>
        </>
      ) : (
        <RadioCardGroup label="카드 플레이트" showControl value={selected} onChange={setSelected} options={plates.map((plate) => ({
          value: plate.id,
          content: <AffiliateCardInfo image={plate.image} name={plate.name} detail={plate.detail}><p className="text-info">{plate.benefit}</p></AffiliateCardInfo>,
        }))} />
      )}
    </SubLayout>
  );
}
