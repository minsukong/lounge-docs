import type { ComponentProps } from "react";
import { Button } from "./button";
import { cn } from "../lib/utils";
import { LoungeIcon } from "./icon";
import "./social-login-button.css";

const labels = {
  kakao: "카카오 로그인",
  naver: "네이버 로그인",
  google: "Google로 로그인",
  apple: "Apple로 로그인",
} as const;
export type SocialProvider = keyof typeof labels;

function brandKey(provider: string): SocialProvider | undefined {
  const key = provider.trim().toLowerCase();
  if (key === "카카오") return "kakao";
  if (key === "네이버") return "naver";
  if (key === "구글") return "google";
  if (key === "애플") return "apple";
  return Object.hasOwn(labels, key) ? (key as SocialProvider) : undefined;
}

export function SocialLoginButton({
  provider,
  recent,
  size = "lg",
  className,
  children,
  ...props
}: ComponentProps<typeof Button> & { provider: string; recent?: boolean }) {
  const brand = brandKey(provider);
  return (
    <Button
      {...props}
      size={size}
      variant="outline"
      data-provider={brand}
      className={cn("lounge-social-button", className)}
    >
      {brand && (
        <span className="lounge-social-mark" aria-hidden>
          <LoungeIcon name={`brand-${brand}`} className="size-full" />
        </span>
      )}
      {children ?? (brand ? labels[brand] : provider + "로 로그인")}
      {recent && (
        <span className="absolute right-5 rounded-full bg-secondary px-2 py-0.5 text-xs leading-normal font-medium text-muted-foreground">
          최근
        </span>
      )}
    </Button>
  );
}
