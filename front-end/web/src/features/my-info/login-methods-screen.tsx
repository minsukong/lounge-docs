"use client";

import { useState } from "react";
import { LoungeIcon, type LoungeIconName } from "@lounge/ui/icon";
import { ItemList, ItemRow } from "@lounge/ui/item";
import { Switch } from "@lounge/ui/switch";
import { ScreenHeading, SubHeaderActions, SubLayout } from "../../components/layout/sub-layout";

const device = [
  { id: "biometric", label: "생체인증", icon: "fingerprint" },
  { id: "pin", label: "간편비밀번호", icon: "ellipsis" },
] as const satisfies { id: string; label: string; icon: LoungeIconName }[];
const social = [
  { id: "naver", label: "네이버", icon: "brand-naver", box: "bg-[#03aa5a]" },
  { id: "kakao", label: "카카오톡", icon: "brand-kakao", box: "bg-[#fee500]" },
  { id: "google", label: "구글", icon: "brand-google", box: undefined },
  { id: "apple", label: "애플", icon: "brand-apple", box: undefined, size: 32 },
] as const;
export type LinkedLoginMethod = (typeof device)[number]["id"] | (typeof social)[number]["id"];

/**
 * 간편 로그인 연결(E-1, E-4). 켜고 끄는 결과는 onToggle이 정하고(해제 확인, 마지막 수단 차단),
 * onToggle이 false를 돌려주면 스위치를 그대로 둡니다. 생체인증을 못 쓰는 기기는 biometricSupported=false로 끕니다.
 */
export function LoginMethodsScreen({ linked, linkedDates = {}, biometricSupported = true, onBack, onToggle, className }: {
  linked: LinkedLoginMethod[];
  linkedDates?: Partial<Record<LinkedLoginMethod, string>>;
  biometricSupported?: boolean;
  onBack?: () => void;
  onToggle?: (method: LinkedLoginMethod, on: boolean) => boolean | void;
  className?: string;
}) {
  const [value, setValue] = useState<LinkedLoginMethod[]>(linked);
  const control = (id: LinkedLoginMethod, label: string, disabled = false) => (
    <Switch label={label} hideLabel disabled={disabled} checked={value.includes(id)} onChange={(on) => {
      if (onToggle?.(id, on) === false) return;
      setValue((current) => (on ? [...current, id] : current.filter((item) => item !== id)));
    }} />
  );
  return (
    <SubLayout className={className} title="간편 로그인 연결" onBack={onBack ?? (() => {})} action={<SubHeaderActions />}>
      <ScreenHeading title="간편 로그인 연결" description="로그인에 사용할 수단을 켜고 끌 수 있어요." />
      <ItemList className="mt-6 border-b pb-6">
        {device.map(({ id, label, icon }) => <ItemRow key={id} className="min-h-14" icon={<LoungeIcon name={icon} />} label={label} description={id === "biometric" && !biometricSupported && <span className="text-xs">이 기기에서 지원하지 않아요</span>} trailing={control(id, label, id === "biometric" && !biometricSupported)} />)}
      </ItemList>
      <ItemList className="mt-6">
        {social.map(({ id, label, icon, box, ...rest }) => (
          <ItemRow key={id} className="min-h-14" label={label} description={linkedDates[id] && <span className="text-xs">{linkedDates[id]} 연결</span>} trailing={control(id, label)}
            icon={<span className={`grid size-9 place-items-center rounded-md ${box ?? ""}`}><LoungeIcon name={icon} size={"size" in rest ? rest.size : 18} /></span>} />
        ))}
      </ItemList>
    </SubLayout>
  );
}
