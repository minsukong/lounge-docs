"use client";

import { useState } from "react";
import { LoungeIcon } from "@lounge/ui/icon";

export type SalesFooterProps = {
  phone: string;
  hours: string;
  lunch: string;
  closed: string;
  business: string[];
  address: string;
  copyright: string;
  defaultOpen?: boolean;
  onPrivacy?: () => void;
  onTerms?: () => void;
};

/** 판매채널 공통 하단 정보. '사업자 정보'를 누르면 펼쳐집니다. */
export function SalesFooter({ phone, hours, lunch, closed, business, address, copyright, defaultOpen = false, onPrivacy, onTerms }: SalesFooterProps) {
  const [open, setOpen] = useState(defaultOpen);
  const link = "rounded-sm underline underline-offset-3 outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <footer className="border-t bg-background text-sm leading-normal">
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2 gap-y-2 px-(--fluid-gutter) py-3.5">
        <dt className="text-muted-foreground">고객센터 :</dt>
        <dd className="text-base leading-tight font-bold"><a href={"tel:" + phone.replaceAll("-", "")}>{phone}</a></dd>
        <dt className="text-muted-foreground">운영시간 :</dt>
        <dd>{hours}<br />(점심 {lunch}, <span className="text-destructive">{closed}</span>)</dd>
      </dl>
      <div className="mx-(--fluid-gutter) flex flex-wrap items-center gap-y-2 border-t py-3.5">
        <button type="button" className={link} onClick={onPrivacy}>개인정보처리방침</button>
        <span aria-hidden className="mx-4 h-3 border-l" />
        <button type="button" className={link} onClick={onTerms}>이용약관</button>
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="ml-auto flex items-center gap-1 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">사업자 정보<LoungeIcon name={open ? "chevron-up" : "chevron-down"} size={16} /></button>
      </div>
      {open && (
        <div className="mx-(--fluid-gutter) mb-4 rounded-sm bg-primary-hover p-3">
          {business.map((line) => <p key={line}>{line}</p>)}
          <p className="mt-4 text-xs text-muted-foreground">{address}<br />{copyright}</p>
        </div>
      )}
    </footer>
  );
}
