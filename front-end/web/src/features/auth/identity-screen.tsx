"use client";

import { LoungeIcon, type LoungeIconName } from "@lounge/ui/icon";
import { AuthHeading } from "./auth-layout";
import type { AuthActionHandler, IdentityMethod } from "./auth.types";

const identityMethods = [
  { method: "certificate", label: "금융인증서 인증" },
  { method: "phone", label: "휴대폰 인증" },
  { method: "card", label: "신용카드 인증" },
  { method: "kakao-bank", label: "카카오뱅크 인증" },
  { method: "toss", label: "토스 인증" },
] as const;

// Figma(본인확인 타일): 모든 수단이 같은 연보라 배경(primary-hover)에 단색 아이콘이다.
const identityIcons = {
  certificate: { name: "identity-certificate", size: 100 },
  phone: { name: "identity-phone", size: 100 },
  card: { name: "identity-card", size: 100 },
  "kakao-bank": { name: "identity-kakao-bank", size: 100 },
  toss: { name: "identity-toss", size: 60 },
} as const satisfies Record<IdentityMethod, { name: LoungeIconName; size: number }>;

function IdentityMark({ method }: { method: IdentityMethod }) {
  const { name, size } = identityIcons[method];
  return (
    <span className="grid size-full place-items-center rounded-lg bg-primary-hover text-foreground">
      <LoungeIcon name={name} size={size} className={size === 100 ? "size-full" : "size-3/5"} />
    </span>
  );
}

/** 본인확인 수단 타일 + 안내. 회원가입과 마이페이지 회원정보 변경이 함께 씁니다. */
export function IdentityOptions({ onSelect }: { onSelect: (method: IdentityMethod) => void }) {
  return (
    <>
      <ul className="flex flex-wrap justify-center gap-x-2 gap-y-5">
        {identityMethods.map(({ method, label }) => (
          <li key={method} className="w-[calc((100%-1rem)/3)] max-w-[6.25rem]">
            <button
              type="button"
              className="flex w-full flex-col items-center gap-2 rounded-lg text-center text-sm focus-visible:outline-2 focus-visible:outline-ring"
              onClick={() => onSelect(method)}
            >
              <span className="block aspect-square w-full"><IdentityMark method={method} /></span>
              <span>{label}</span>
            </button>
          </li>
        ))}
      </ul>
      <ul className="list-disc space-y-3 border-t border-border pt-9 pl-5 text-sm text-muted-foreground marker:text-[0.625rem]">
        <li>본인확인 시 성명, 생년월일, 휴대폰번호 (카드 본인확인 제외)를 저장합니다.</li>
        <li>
          휴대폰 및 카드 본인확인이 잘 되지 않으면 본인확인기관 고객센터로 문의해주세요.
          <br />코리아크레딧뷰로(주) 고객센터 : <a href="tel:027081000">02-708-1000</a>
        </li>
        <li>본인확인 수단이 없으신 고객님은 더라운지 고객센터 <a href="tel:18117437">1811-7437</a> 또는 카카오톡 &quot;더라운지&quot;로 문의를 남겨주시면 확인 후 연락드리겠습니다.</li>
      </ul>
    </>
  );
}

export function IdentityScreen({ subject = "member", onAction }: {
  subject?: "member" | "guardian";
  onAction: AuthActionHandler;
}) {
  return (
    <div className="flex flex-col gap-9 py-5">
      <div className="flex flex-col gap-2 text-center">
        <AuthHeading>{subject === "guardian" ? "보호자 본인확인을 진행해주세요" : "본인확인을 진행해주세요"}</AuthHeading>
        <p className="text-sm leading-normal text-muted-foreground">본인확인은 최초 1회에 한합니다.</p>
      </div>
      <IdentityOptions onSelect={(method) => onAction({ type: "verify-identity", method, subject })} />
    </div>
  );
}
