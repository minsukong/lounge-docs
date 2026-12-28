"use client";

import { useState } from "react";
import { Button } from "@lounge/ui/button";
import { LoungeIcon } from "@lounge/ui/icon";
import { Tabs } from "@lounge/ui/tabs";
import { ScreenHeading, SubHeaderActions, SubLayout } from "../../components/layout/sub-layout";

export type PointEntry = { id: string; kind: "적립" | "사용" | "소멸"; title: string; date: string; amount: number };
const tabs = ["전체", "적립", "사용", "소멸"] as const;
export type PointTab = (typeof tabs)[number];

/** 포인트 현황·내역(C-1, C-3). 조회 기간은 PeriodSheet에서 고릅니다. */
export function PointScreen({ available, expiring, period, entries, initialTab = "전체", onBack, onPeriod, className }: {
  available: string;
  /** 30일 이내 소멸예정 포인트 */
  expiring: string;
  /** "최근 1년" */
  period: string;
  entries: PointEntry[];
  initialTab?: PointTab;
  onBack?: () => void;
  onPeriod?: () => void;
  className?: string;
}) {
  const [tab, setTab] = useState<string>(initialTab);
  const shown = tab === "전체" ? entries : entries.filter(({ kind }) => kind === tab);
  return (
    <SubLayout className={className} title="포인트" onBack={onBack ?? (() => {})} action={<SubHeaderActions />} topButton>
      <ScreenHeading title="포인트 현황" />
      <dl className="mt-4 grid gap-2 rounded-md bg-muted p-5 text-sm leading-normal">
        <div className="flex items-center justify-between gap-2"><dt className="text-base">사용가능</dt><dd className="text-2xl leading-tight font-bold text-primary">{available}</dd></div>
        <div className="flex items-center justify-between gap-2"><dt>30일 이내 소멸예정</dt><dd className="font-bold">{expiring}</dd></div>
      </dl>
      <Tabs label="포인트 내역 구분" fill value={tab} onValueChange={setTab} className="mt-9 flex-1 content-start gap-2" items={tabs.map((label) => ({
        label,
        content: label === tab && (
          <>
            <Button variant="link" size="xs" className="ml-auto flex px-0" onClick={onPeriod}>{period}<LoungeIcon name="chevron-down" className="text-muted-foreground" /></Button>
            {shown.length ? <ul className="divide-y border-b">{shown.map((entry) => <PointRow key={entry.id} entry={entry} />)}</ul> : (
              <div className="grid justify-items-center gap-3 py-20 text-center text-sm text-muted-foreground"><LoungeIcon name="inbox" size={32} strokeWidth={1.5} /><p>조회 기간에 {tab === "전체" ? "포인트" : tab} 내역이 없어요.</p></div>
            )}
          </>
        ),
      }))} />
    </SubLayout>
  );
}

function PointRow({ entry }: { entry: PointEntry }) {
  return (
    <li className="flex items-center justify-between gap-3 py-3.5 leading-normal">
      <p className="min-w-0 text-sm"><span className="block break-words">[{entry.kind}] {entry.title}</span><span className="text-xs text-muted-foreground">{entry.date}</span></p>
      <strong className={entry.amount > 0 ? "shrink-0 text-base text-primary" : "shrink-0 text-base"}>{entry.amount > 0 && "+"}{entry.amount.toLocaleString("ko-KR")}P</strong>
    </li>
  );
}
