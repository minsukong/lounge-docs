"use client";

import { LoungeIcon } from "@lounge/ui/icon";
import { AuthHeading } from "./auth-layout";
import type { AuthActionHandler, IdentityMethod } from "./auth.types";
import styles from "./identity-screen.module.css";

const identityMethods = [
  { method: "certificate", label: "금융인증서 인증" },
  { method: "phone", label: "휴대폰 인증" },
  { method: "card", label: "신용카드 인증" },
  { method: "kakao-bank", label: "카카오뱅크 인증" },
  { method: "toss", label: "토스 인증" },
] as const;

function IdentityMark({ method }: { method: IdentityMethod }) {
  switch (method) {
    case "certificate":
    case "phone":
      return <LoungeIcon name={`identity-${method}`} size={100} className="max-w-full h-auto" />;
    case "card":
      return (
        <span className="grid size-full place-items-center rounded-lg bg-secondary" aria-hidden>
          <span className="grid h-11 w-[1.875rem] place-items-center rounded-sm border-[0.1875rem] border-current">
            <LoungeIcon name="identity-fingerprint" size={16} />
          </span>
        </span>
      );
    case "kakao-bank":
      return <span className={"grid size-full place-items-center rounded-lg " + styles.kakao}><LoungeIcon name="identity-kakao" size={78} /></span>;
    case "toss":
      return <span className={"grid size-full place-items-center rounded-lg " + styles.toss}><LoungeIcon name="identity-toss" size={60} /></span>;
  }
}

export function IdentityScreen({ subject = "member", onAction }: {
  subject?: "member" | "guardian";
  onAction: AuthActionHandler;
}) {
  return (
    <div className="flex flex-col gap-9 py-5">
      <AuthHeading className={subject === "guardian" ? "-mb-2" : undefined}>본인확인을 해주세요.</AuthHeading>
      <ul className="flex flex-wrap justify-center gap-x-2 gap-y-7">
        {identityMethods.map(({ method, label }) => (
          <li key={method} className="w-[calc((100%-1rem)/3)] max-w-[6.25rem]">
            <button
              type="button"
              className="flex w-full flex-col items-center gap-2 rounded-lg text-center text-sm font-medium focus-visible:outline-2 focus-visible:outline-ring"
              onClick={() => onAction({ type: "verify-identity", method, subject })}
            >
              <span className="block aspect-square w-full"><IdentityMark method={method} /></span>
              <span>{label}</span>
            </button>
          </li>
        ))}
      </ul>
      <ul className="list-disc space-y-3 border-t border-border pt-9 pl-5 text-sm text-muted-foreground marker:text-[0.625rem]">
        <li>본인확인은 최초 1회에 한합니다.</li>
        <li>본인확인 시 성명, 생년월일, 휴대폰번호 (카드 본인확인 제외)를 저장합니다.</li>
        <li>
          휴대폰 및 카드 본인확인이 잘 되지 않으면 본인확인기관 고객센터로 문의해주세요.
          <br />코리아크레딧뷰로(주) 고객센터 : <a href="tel:027081000">02-708-1000</a>
        </li>
        <li>본인확인 수단이 없으신 고객님은 더라운지 고객센터 <a href="tel:18117437">1811-7437</a> 또는 카카오톡 &quot;더라운지&quot;로 문의를 남겨주시면 확인 후 연락드리겠습니다.</li>
      </ul>
    </div>
  );
}
