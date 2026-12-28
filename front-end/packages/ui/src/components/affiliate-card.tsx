import type { ReactNode } from "react";
import { Heading, type HeadingLevel } from "../lib/heading";
import { cn } from "../lib/utils";

/** 제휴 카드사. 순서는 시안의 카드사 선택 화면과 같습니다. */
export const affiliateCardIssuers = [
  { id: "shinhan", name: "신한카드", logo: new URL("./assets/issuer-shinhan.svg", import.meta.url).href },
  { id: "samsung", name: "삼성카드", logo: new URL("./assets/issuer-samsung.svg", import.meta.url).href },
  { id: "hyundai", name: "현대카드", logo: new URL("./assets/issuer-hyundai.svg", import.meta.url).href },
  { id: "kb", name: "KB국민카드", logo: new URL("./assets/issuer-kb.svg", import.meta.url).href },
  { id: "hana", name: "하나카드", logo: new URL("./assets/issuer-hana.svg", import.meta.url).href },
  { id: "lotte", name: "롯데카드", logo: new URL("./assets/issuer-lotte.svg", import.meta.url).href },
  { id: "bc", name: "BC카드", logo: new URL("./assets/issuer-bc.svg", import.meta.url).href },
  { id: "nh", name: "NH농협카드", logo: new URL("./assets/issuer-nh.svg", import.meta.url).href },
  { id: "woori", name: "우리카드", logo: new URL("./assets/issuer-woori.svg", import.meta.url).href },
  { id: "ibk", name: "IBK카드", logo: new URL("./assets/issuer-ibk.svg", import.meta.url).href },
  { id: "kakao", name: "카카오카드", logo: new URL("./assets/issuer-kakao.svg", import.meta.url).href },
] as const;
export type AffiliateCardIssuer = (typeof affiliateCardIssuers)[number]["id"];

/** 카드사 로고. boxed는 48px 회색 상자 안에 넣습니다(시트 제목 등). */
export function AffiliateCardLogo({ issuer, boxed = false, className }: { issuer: AffiliateCardIssuer; boxed?: boolean; className?: string }) {
  const logo = affiliateCardIssuers.find(({ id }) => id === issuer)?.logo;
  const image = <span aria-hidden className={cn("block bg-contain bg-center bg-no-repeat", boxed ? "h-7 w-11" : "h-8 w-[3.125rem]", !boxed && className)} style={{ backgroundImage: `url("${logo}")` }} />;
  return boxed ? <span className={cn("grid size-12 shrink-0 place-items-center rounded-sm bg-sidebar", className)}>{image}</span> : image;
}

/** 카드사 선택 타일 묶음(3열). 고른 카드사는 브랜드색 2px 테두리입니다. */
export function AffiliateCardIssuerPicker({ value, onChange, disabled }: { value?: AffiliateCardIssuer; onChange?: (value: AffiliateCardIssuer) => void; disabled?: boolean }) {
  return (
    <div role="radiogroup" aria-label="카드사" className="grid grid-cols-3 gap-3 @max-[22.5rem]:gap-2 @min-[40rem]:grid-cols-4">
      {affiliateCardIssuers.map(({ id, name }) => (
        <button key={id} type="button" role="radio" aria-checked={value === id} disabled={disabled} onClick={() => onChange?.(id)}
          className={cn("pressable flex min-h-[5.6875rem] min-w-0 flex-col items-center justify-center gap-1.5 rounded-sm bg-sidebar px-1 text-sm leading-normal font-medium outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)", value === id && "shadow-[inset_0_0_0_2px_var(--primary)]")}>
          <AffiliateCardLogo issuer={id} />
          {name}
        </button>
      ))}
    </div>
  );
}

/**
 * 카드 플레이트 이미지. 세로(portrait)는 목록용, 가로(landscape)는 크게 보여 줄 때 씁니다.
 * 폭은 className으로 정하고 높이는 카드 비율로 맞춥니다.
 */
export function AffiliateCardPlate({ src, orientation = "portrait", className }: { src: string; orientation?: "portrait" | "landscape"; className?: string }) {
  return <span aria-hidden className={cn("block shrink-0 bg-cover bg-center bg-no-repeat", orientation === "portrait" ? "aspect-[40/64] w-10 rounded-xs" : "aspect-[230/145] w-full rounded-md", className)} style={{ backgroundImage: `url("${src}")` }} />;
}

/** 결제·대표 상태 배지. 금색은 시안의 콘텐츠 색을 그대로 씁니다(kong 확인). */
export function AffiliateCardBadge({ kind }: { kind: "simple-pay" | "primary" | "reregister" }) {
  const [label, tone] = {
    "simple-pay": ["간편결제", "bg-primary"],
    primary: ["대표카드", "bg-[#ba996e]"],
    reregister: ["간편결제 재등록 필요", "bg-destructive"],
  }[kind];
  return <span className={cn("inline-flex h-5 items-center rounded-full px-1.5 text-[0.6875rem] leading-none font-medium whitespace-nowrap text-white", tone)}>{label}</span>;
}

/** 카드 이미지 + 이름 + 카드사·번호 + 보조 문구 한 묶음(플레이트 선택, 카드 관리, 검색 결과, 결제 카드). */
export function AffiliateCardInfo({ image, name, detail, children, headingLevel = 3, className }: {
  image: string;
  name: string;
  detail?: ReactNode;
  children?: ReactNode;
  headingLevel?: HeadingLevel;
  className?: string;
}) {
  return (
    <div className={cn("flex min-w-0 items-center gap-3", className)}>
      <AffiliateCardPlate src={image} />
      <div className="min-w-0 flex-1 text-sm leading-normal">
        <Heading level={headingLevel} className="text-base font-bold break-keep">{name}</Heading>
        {detail && <p className="mt-0.5 text-bottom-menu-foreground">{detail}</p>}
        {children && <div className="mt-0.5">{children}</div>}
      </div>
    </div>
  );
}
