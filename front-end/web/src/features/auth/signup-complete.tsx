"use client";

import { LoungeIcon } from "@lounge/ui/icon";
import { Button } from "@lounge/ui/button";
import { useState } from "react";
import { Toast } from "@lounge/ui/toast";
import { AuthActions, AuthDivider } from "./auth-layout";
import { AuthMethodIcon } from "./auth-method-icon";
import { internationalProviders, providerNames } from "./social-buttons";
import type { AuthActionHandler, AuthView } from "./auth.types";
const iconClass = "size-[3.125rem] min-w-0 shrink-0 rounded-full border-0 p-0 [&>span]:size-full";

export function SignupComplete({ view, onAction }: {
  view: Extract<AuthView, { screen: "signup-complete" }>;
  onAction: AuthActionHandler;
}) {
  const foreign = view.member === "foreign";
  const providers = foreign ? internationalProviders : (["naver", "kakao", "google", "apple"] as const);
  const visibleProviders = providers.filter((provider) => provider !== view.connectedProvider);
  const [toast, setToast] = useState(view.toast ?? "");
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-1 flex-col justify-center gap-9 py-5">
        <div className="flex flex-col items-center gap-5">
          <div className="relative size-24 overflow-hidden rounded-full bg-secondary" aria-hidden>
            <LoungeIcon name="avatar-head" size={30} className="absolute top-[1.1875rem] left-[2.0625rem]" />
            <LoungeIcon name="avatar-body" size={55} className="absolute top-[3.0625rem] left-5" />
          </div>
          <p className="text-center text-xl leading-[1.3]">
            <strong>{view.name}</strong>님<br />더 라운지 회원가입을 환영합니다.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <AuthDivider>로그인 연결하기</AuthDivider>
          {/* Figma G-1: 첫 줄 SNS, 둘째 줄 생체인증·간편 비밀번호(50px 원, 8px 간격). */}
          <div className="flex flex-col items-center gap-2">
            <div className="flex flex-wrap justify-center gap-2">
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
            <div className="flex justify-center gap-2">
              <Button type="button" variant="ghost" className={iconClass} aria-label="생체인증 연결" onClick={() => onAction({ type: "biometric", intent: "link" })}>
                <AuthMethodIcon method="biometric" decorative />
              </Button>
              <Button type="button" variant="ghost" className={iconClass} aria-label="간편 비밀번호 연결" onClick={() => onAction({ type: "select-pin" })}>
                <AuthMethodIcon method="pin" decorative />
              </Button>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center gap-5 rounded-md bg-primary-hover px-5 py-7 text-center text-sm leading-normal">
          <p><strong className="font-medium">공항 라운지 무료 이용 안내</strong><br />제휴 카드가 있으시면 등록 후 이용하세요.</p>
          <button type="button" onClick={() => onAction({ type: "register-card" })}
            className="inline-flex items-center gap-1 rounded-sm outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)">
            <span className="underline underline-offset-4">제휴카드 등록하러 가기</span>
            <LoungeIcon name="plus" className="size-4" aria-hidden />
          </button>
        </div>
      </div>
      <AuthActions className="pt-4"><Button type="button" size="lg" onClick={() => onAction({ type: "home" })}>메인으로 가기</Button></AuthActions>
      <Toast message={toast} status="success" onDismiss={() => setToast("")} />
    </div>
  );
}
