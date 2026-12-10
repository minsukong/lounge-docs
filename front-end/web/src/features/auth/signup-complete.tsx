"use client";

import { LoungeIcon } from "@lounge/ui/icon";
import { Button } from "@lounge/ui/button";
import { cn } from "@lounge/ui/utils";
import { AuthActions, AuthDivider } from "./auth-layout";
import { AuthMethodIcon } from "./auth-method-icon";
import { internationalProviders, providerNames } from "./social-buttons";
import type { AuthActionHandler, AuthView } from "./auth.types";
const iconClass = "aspect-square h-auto w-[3.125rem] min-w-0 shrink rounded-full border-0 p-0 [&>span]:size-full";

export function SignupComplete({ view, onAction }: {
  view: Extract<AuthView, { screen: "signup-complete" }>;
  onAction: AuthActionHandler;
}) {
  const foreign = view.member === "foreign";
  const providers = foreign ? internationalProviders : (["naver", "kakao", "google", "apple"] as const);
  const social = view.social ?? Boolean(view.connectedProvider);
  const visibleProviders = providers.filter((provider) => provider !== view.connectedProvider);
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-1 flex-col justify-center gap-9 py-5">
      <div className="relative mx-auto size-24 overflow-hidden rounded-full bg-secondary" aria-hidden>
        <LoungeIcon name="avatar-head" size={30} className="absolute top-[1.1875rem] left-[2.0625rem]" />
        <LoungeIcon name="avatar-body" size={55} className="absolute top-[3.0625rem] left-5" />
      </div>
      <p className="text-center text-xl leading-[1.3]">
        <strong>{view.name}</strong>님<br />더 라운지 회원가입을 환영합니다.
      </p>
      <div className="flex flex-col gap-4">
        <AuthDivider>로그인 연결하기</AuthDivider>
        <div className={cn("flex items-center justify-center", foreign ? "gap-2 min-[21.875rem]:gap-7" : "gap-0.5 min-[23.4375rem]:gap-[0.4375rem]")}>
          <Button type="button" variant="ghost" className={iconClass} aria-label="생체인증 연결" onClick={() => onAction({ type: "biometric", intent: "link" })}>
            <AuthMethodIcon method="biometric" decorative />
          </Button>
          <Button type="button" variant="ghost" className={iconClass} aria-label="간편 비밀번호 연결" onClick={() => onAction({ type: "select-pin" })}>
            <AuthMethodIcon method="pin" decorative />
          </Button>
          {visibleProviders.map((provider) => (
            <Button
              key={provider} type="button" variant="ghost" className={iconClass}
              aria-label={providerNames[provider] + " 연결"}
              onClick={() => onAction({ type: "social", provider, intent: "link" })}
            >
              <AuthMethodIcon method={provider} decorative />
            </Button>
          ))}
        </div>
      </div>
      <div className={cn("flex flex-col text-center", social ? "gap-5" : "gap-4")}>
        <p className="text-sm leading-normal">공항 라운지 무료 이용 안내<br />제휴 카드가 있으시면 등록 후 이용하세요.</p>
        <Button type="button" variant="secondary" onClick={() => onAction({ type: "register-card" })}>제휴카드 등록하러 가기 &gt;</Button>
      </div>
      </div>
      {foreign && <AuthActions className="pt-4"><Button type="button" size="lg" onClick={() => onAction({ type: "home" })}>메인으로 가기</Button></AuthActions>}
    </div>
  );
}
