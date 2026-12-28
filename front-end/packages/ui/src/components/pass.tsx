"use client";

import type { ReactNode } from "react";
import { Heading, type HeadingLevel } from "../lib/heading";
import { formatDuration, useCountdown } from "../lib/use-countdown";
import { cn } from "../lib/utils";
import { LoungeIcon, type LoungeIconName } from "./icon";

/** 이용권 종류 → 그림. 전세계(worldwide) 상품은 같은 그림 오른쪽 아래에 지구본을 겹칩니다. */
const passArtworks: Record<PassKind, { icon?: LoungeIconName; image?: string; worldwide?: boolean }> = {
  lounge: { icon: "service-lounge" },
  world: { icon: "service-lounge", worldwide: true },
  coffee: { icon: "service-airport-coffee" },
  esim: { icon: "service-esim", worldwide: true },
  gift: { image: new URL("./assets/benefit-gift.png", import.meta.url).href },
};
const globe = new URL("./assets/benefit-world-lounge.png", import.meta.url).href;
export type PassKind = "lounge" | "world" | "coffee" | "esim" | "gift";

/** 이용권 그림. boxed는 48px 회색 상자(시트 제목) */
export function PassArtwork({ kind, boxed = false, className }: { kind: PassKind; boxed?: boolean; className?: string }) {
  const { icon, image, worldwide } = passArtworks[kind];
  return (
    <span aria-hidden className={cn("relative block shrink-0", boxed ? "size-12 rounded-sm bg-sidebar p-1" : "size-14", className)}>
      {icon ? <LoungeIcon name={icon} size="100%" /> : <span className="block size-full bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url("${image}")` }} />}
      {worldwide && <span className="absolute right-0 bottom-1 size-[45%] bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url("${globe}")` }} />}
    </span>
  );
}

/** 내 카드의 혜택 이용권 한 장. 점선 오른쪽에서 받기(download) 또는 QR 보기를 누릅니다. */
export function PassCard({ kind, title, description, uses, issued = false, selected = false, headingLevel = 3, onClick }: {
  kind: PassKind;
  title: string;
  description?: ReactNode;
  uses?: string;
  /** 이미 받은 이용권이면 QR보기로 바뀝니다. */
  issued?: boolean;
  selected?: boolean;
  headingLevel?: HeadingLevel;
  onClick?: () => void;
}) {
  return (
    <article data-selected={selected || undefined} className="flex min-h-[5.3125rem] items-stretch rounded-md border bg-card py-3 data-selected:border-primary data-selected:shadow-[inset_0_0_0_1px_var(--primary)]">
      <div className="flex min-w-0 flex-1 items-center gap-4 pl-3">
        <PassArtwork kind={kind} />
        <div className="min-w-0 pr-2 leading-normal">
          <Heading level={headingLevel} className="text-base font-medium break-keep">{title}</Heading>
          {description && <p className="text-xs break-keep">{description}</p>}
          {uses && <p className="text-sm text-info">{uses}</p>}
        </div>
      </div>
      <button type="button" aria-label={`${title} ${issued ? "QR보기" : "받기"}`} onClick={onClick} className="grid w-16 shrink-0 place-content-center justify-items-center gap-0.5 border-l border-dashed text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset">
        <LoungeIcon name={issued ? "qr" : "download"} size={24} strokeWidth={1.5} />
        {issued && "QR보기"}
      </button>
    </article>
  );
}

/** 점선 절취선으로 나뉜 흰 티켓. 각 칸을 배열로 넣습니다. */
export function PassTicket({ sections, className }: { sections: ReactNode[]; className?: string }) {
  return (
    <div className={className}>
      {sections.map((section, index) => (
        <div key={index} className={cn("relative rounded-lg bg-card p-4", index > 0 && "before:absolute before:inset-x-4 before:top-0 before:border-t before:border-dashed before:border-border")}>{section}</div>
      ))}
    </div>
  );
}

/** QR + 번호 + 인원. 실제 QR 값 만들기는 연동 단계에서 정하고, 지금은 이미지를 받습니다(TBD). */
export function PassCode({ src, code, people, children }: { src: string; code: string; people?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 text-center text-sm leading-normal">
      {/* eslint-disable-next-line @next/next/no-img-element -- 패키지 공통 부품이라 next/image를 쓰지 않습니다. */}
      <img src={src} alt="이용권 QR 코드" className="size-26 bg-white [image-rendering:pixelated]" />
      <div>
        <p className="text-base font-bold tabular-nums">{code}</p>
        {people && <p>{people}</p>}
      </div>
      {children}
    </div>
  );
}

/** 남은 시간 + 줄어드는 막대. onCancel이 있으면 오른쪽에 취소 버튼을 둡니다. */
export function PassRemainingTime({ seconds, total, label = "남은시간", onCancel, className }: { seconds: number; total: number; label?: string; onCancel?: () => void; className?: string }) {
  const remaining = useCountdown(seconds) ?? 0;
  const percent = Math.max(0, Math.min(100, (remaining / total) * 100));
  return (
    <div className={cn("flex items-center gap-2 text-sm leading-normal", className)}>
      <span className="shrink-0">{label}</span>
      <time className="shrink-0 font-bold tabular-nums">{formatDuration(remaining)}</time>
      <span role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(percent)} className="h-1 min-w-6 flex-1 overflow-hidden rounded-full bg-border">
        <span className="block h-full rounded-full bg-info" style={{ width: `${percent}%` }} />
      </span>
      {onCancel && <button type="button" onClick={onCancel} className="h-8 shrink-0 rounded-sm bg-sidebar px-3 font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring">취소</button>}
    </div>
  );
}
