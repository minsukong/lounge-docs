import { LoungeIcon } from "@lounge/ui/icon";
import { cn } from "@lounge/ui/utils";
import { providerNames } from "./social-buttons";
import type { LoginMethod } from "./auth.types";


export function AuthMethodIcon({ method, compact = false, decorative = false }: {
  method: LoginMethod;
  compact?: boolean;
  decorative?: boolean;
}) {
  const label = method === "biometric" ? "생체인증" : method === "pin" ? "간편 비밀번호" : providerNames[method];
  const markSize = compact ? "size-3.5" : "size-6";

  return (
    <span
      className={cn("grid shrink-0 place-items-center overflow-hidden rounded-full bg-muted text-primary", compact ? "size-[1.125rem]" : "size-[3.125rem]")}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
    >
      {method === "biometric" && <LoungeIcon name="fingerprint" className={markSize} aria-hidden />}
      {method === "pin" && <LoungeIcon name="rectangle-ellipsis" className={markSize} aria-hidden />}
      {method !== "biometric" && method !== "pin" && <LoungeIcon name={`link-${method}`} className={!compact && method === "kakao" ? "size-[96%]" : "size-full"} />}
    </span>
  );
}
