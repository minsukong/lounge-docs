"use client";

import { useState } from "react";
import { Button } from "@lounge/ui/button";
import { LoungeIcon } from "@lounge/ui/icon";
import { ItemList, ItemRow } from "@lounge/ui/item";
import { Switch } from "@lounge/ui/switch";
import { SubHeaderActions, SubLayout } from "../../components/layout/sub-layout";

export type NotificationChannel = "sms" | "email" | "push" | "location";
const channels = [{ id: "sms", label: "문자" }, { id: "email", label: "이메일" }, { id: "push", label: "푸시" }] as const;

/** 정보 수신 설정(H-1). onToggle이 false를 돌려주면(해지 확인 창을 띄우는 동안 등) 스위치를 그대로 둡니다. */
export function NotificationScreen({ enabled, onBack, onToggle, onTerms, onDeviceSettings, className }: {
  enabled: NotificationChannel[];
  onBack?: () => void;
  onToggle?: (channel: NotificationChannel, on: boolean) => boolean | void;
  onTerms?: () => void;
  /** 기기 알림 설정 열기. 앱 연동 규격 TBD. */
  onDeviceSettings?: () => void;
  className?: string;
}) {
  const [value, setValue] = useState(enabled);
  const control = (id: NotificationChannel, label: string) => (
    <Switch label={label} hideLabel checked={value.includes(id)} onChange={(on) => {
      if (onToggle?.(id, on) === false) return;
      setValue((current) => (on ? [...current, id] : current.filter((item) => item !== id)));
    }} />
  );
  return (
    <SubLayout className={className} title="정보 수신 설정" onBack={onBack ?? (() => {})} action={<SubHeaderActions />} bodyClassName="gap-9 leading-normal">
      <div>
        <ItemList title="알림설정 (선택)">{channels.map(({ id, label }) => <ItemRow key={id} label={label} trailing={control(id, label)} />)}</ItemList>
        <p className="mt-3 text-sm break-keep text-muted-foreground">수신 거부 시 광고성 혜택 및 이벤트 정보는 받을 수 없습니다. 서비스 이용에 필요한 안내는 동의 여부와 관계없이 제공됩니다.</p>
      </div>
      <section>
        <div className="flex flex-wrap items-center gap-x-2">
          <h2 className="text-lg font-bold">위치 정보 이용동의 (선택)</h2>
          <button type="button" onClick={onTerms} className="inline-flex items-center gap-2 rounded-sm text-xs text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring">약관보기<LoungeIcon name="chevron-right" size={16} /></button>
        </div>
        <p className="mt-1 text-sm break-keep text-muted-foreground">현재 위치를 기반으로 주변 공항 시설, 가까운 라운지 및 이동 경로를 안내해드립니다.</p>
        <div className="mt-4 flex items-center gap-2 text-base"><span aria-hidden>위치 정보 서비스 약관동의</span>{control("location", "위치 정보 서비스 약관동의")}</div>
      </section>
      <section>
        <h2 className="text-lg font-bold">앱 푸시 알림 설정</h2>
        <div className="mt-1 flex items-center justify-between gap-3"><p className="min-w-0 text-sm break-keep text-muted-foreground">알림 및 진동이 오지 않을 경우 단말기의 더라운지 알림 설정을 확인해주세요.</p><Button variant="secondary" className="px-5" onClick={onDeviceSettings}>설정하기</Button></div>
      </section>
    </SubLayout>
  );
}
