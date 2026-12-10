"use client";

import { SocialLoginButton } from "@lounge/ui/social-login-button";
import type { SocialProvider } from "./auth.types";

export const allProviders = ["kakao", "naver", "google", "apple"] as const;
export const internationalProviders = ["google", "apple"] as const;

export const providerNames: Record<SocialProvider, string> = {
  kakao: "카카오",
  naver: "네이버",
  google: "Google",
  apple: "Apple",
};

export function SocialButtons({ providers, intent, recent, onSelect }: {
  providers: readonly SocialProvider[];
  intent: "login" | "signup";
  recent?: SocialProvider;
  onSelect: (provider: SocialProvider) => void;
}) {
  return (
    <div className="flex w-full flex-col gap-3">
      {providers.map((provider) => (
        <SocialLoginButton
          key={provider}
          type="button"
          provider={provider}
          size="default"
          recent={recent === provider}
          onClick={() => onSelect(provider)}
        >
          {intent === "signup"
            ? providerNames[provider] + (provider === "google" || provider === "apple" ? "로 계속하기" : " 계속하기")
            : undefined}
        </SocialLoginButton>
      ))}
    </div>
  );
}
