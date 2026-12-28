"use client";

import { useState } from "react";
import { ItemList, ItemRow } from "@lounge/ui/item";
import { Switch } from "@lounge/ui/switch";
import { SubHeaderActions, SubLayout } from "../../components/layout/sub-layout";

/** 앱 잠금 설정(J-1~J-3). 앱 잠금이 꺼져 있으면 비밀번호 변경과 생체ID는 누를 수 없습니다. */
export function AppLockScreen({ defaultLocked = false, defaultBiometric = false, onBack, onLockChange, onChangePin, onBiometricChange, className }: {
  defaultLocked?: boolean;
  defaultBiometric?: boolean;
  onBack?: () => void;
  onLockChange?: (on: boolean) => void;
  onChangePin?: () => void;
  onBiometricChange?: (on: boolean) => void;
  className?: string;
}) {
  const [locked, setLocked] = useState(defaultLocked);
  const [biometric, setBiometric] = useState(defaultBiometric);
  const muted = locked ? undefined : "text-muted-foreground";
  return (
    <SubLayout className={className} title="앱 잠금 설정" onBack={onBack ?? (() => {})} action={<SubHeaderActions />}>
      <ItemList title="사용 설정">
        <ItemRow label="앱 잠금 사용" trailing={<Switch label="앱 잠금 사용" hideLabel checked={locked} onChange={(on) => { setLocked(on); onLockChange?.(on); }} />} />
      </ItemList>
      <p className="mt-1 border-b pb-9 text-sm leading-normal break-keep text-muted-foreground">앱 접근 시 비밀번호나 Touch/Face ID로 인증하도록 설정할 수 있습니다.</p>
      <ItemList className="mt-6">
        <ItemRow className="min-h-14 disabled:opacity-100" label={<span className={muted}>잠금 비밀번호 변경</span>} disabled={!locked} onClick={() => onChangePin?.()} />
        <ItemRow className="min-h-14" label={<span className={muted}>생체ID (Touch, Face) 사용</span>} trailing={<Switch label="생체ID (Touch, Face) 사용" hideLabel disabled={!locked} checked={locked && biometric} onChange={(on) => { setBiometric(on); onBiometricChange?.(on); }} />} />
      </ItemList>
    </SubLayout>
  );
}
