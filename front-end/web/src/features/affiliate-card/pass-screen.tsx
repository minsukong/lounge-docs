import { Accordion } from "@lounge/ui/accordion";
import { AffiliateCardPlate } from "@lounge/ui/affiliate-card";
import { BulletList } from "@lounge/ui/bullet-list";
import { Button } from "@lounge/ui/button";
import { sampleJourneyPass, samplePassLogos } from "@lounge/ui/home-media";
import { LoungeIcon } from "@lounge/ui/icon";
import { PassCode, PassRemainingTime, PassTicket } from "@lounge/ui/pass";
import { BoardingPass, type Journey } from "@lounge/ui/personalization";
import { SubLayout } from "../../components/layout/sub-layout";

export type PassScreenProps = {
  cardImage: string;
  cardName: string;
  holder: string;
  passName: string;
  qr: string;
  code: string;
  people: string;
  remainingSeconds: number;
  totalSeconds: number;
  guide: { title: string; items: string[] }[];
  locationTitle: string;
  locationItems: string[];
  /** 등록한 항공편. 없으면 항공편 등록 안내를 보여 줍니다. */
  journey?: Journey;
  defaultOpen?: string[];
  onBack?: () => void;
  onSaveOffline?: () => void;
  onCancel?: () => void;
  onAddJourney?: () => void;
  onBuyCompanion?: () => void;
  className?: string;
};

/** 카드 혜택 이용권 QR(I-6, I-6-1) */
export function PassScreen(props: PassScreenProps) {
  return (
    <SubLayout className={props.className} title="이용권" onBack={props.onBack ?? (() => {})} flush bodyClassName="bg-sidebar" topButton>
      <PassTicket className="mx-(--fluid-gutter) my-5" sections={[
        <div key="card" className="flex items-center gap-2 leading-normal">
          <AffiliateCardPlate src={props.cardImage} className="w-9.5" />
          <p className="min-w-0"><span className="block text-sm break-keep">{props.cardName}</span><strong className="text-base">{props.holder}</strong></p>
        </div>,
        <div key="qr" className="flex flex-col items-center gap-4 py-1">
          <div className="flex flex-col items-center gap-2">
            <h2 className="text-center text-xl leading-normal font-bold">{props.passName}</h2>
            <span className="flex items-center gap-2 rounded-sm bg-sidebar px-3 py-0.5">
              {samplePassLogos.map(({ src, name, width }) => <span key={name} role="img" aria-label={name} className="block h-4 bg-contain bg-center bg-no-repeat" style={{ width: `${width / 16}rem`, backgroundImage: `url("${src}")` }} />)}
            </span>
          </div>
          <PassCode src={props.qr} code={props.code} people={props.people}>
            <Button variant="outline" size="xs" onClick={props.onSaveOffline}><LoungeIcon name="download" />오프라인으로 받기</Button>
          </PassCode>
        </div>,
        <PassRemainingTime key="time" seconds={props.remainingSeconds} total={props.totalSeconds} onCancel={props.onCancel ?? (() => {})} />,
      ]} />
      <Accordion multiple appearance="section" defaultValue={props.defaultOpen} items={[
        { title: "이용안내", content: <div className="grid gap-3">{props.guide.map(({ title, items }) => <section key={title}><h3 className="mb-1 font-medium">{title}</h3><BulletList items={items} className="gap-1" /></section>)}</div> },
        { title: props.locationTitle, content: <BulletList items={props.locationItems} className="gap-1" /> },
      ]} />
      <div className="mt-2 flex flex-1 flex-col gap-6 bg-background px-(--fluid-gutter) py-5">
        {props.journey ? <BoardingPass journey={props.journey} /> : (
          <section className="rounded-md bg-sidebar p-5 leading-normal">
            <div className="flex items-start justify-between gap-2">
              <div><h2 className="text-base font-bold">라운지 입장 시<br /><span className="text-primary">항공권</span>을 함께 보여주세요.</h2><p className="mt-2 text-sm break-keep">항공편 등록시 여기에 탑승권 노출됩니다.</p></div>
              <span aria-hidden className="aspect-square w-18 shrink-0 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url("${sampleJourneyPass}")` }} />
            </div>
            <Button variant="secondary" size="sm" className="mt-4 w-full" onClick={props.onAddJourney}>항공편 등록</Button>
          </section>
        )}
        <Button size="lg" className="w-full" onClick={props.onBuyCompanion}>동반자 할인 구매</Button>
      </div>
    </SubLayout>
  );
}
