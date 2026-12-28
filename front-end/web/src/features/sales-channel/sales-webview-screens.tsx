import type { ReactNode } from "react";
import { SalesLayout, type SalesNavigation } from "./sales-layout";

/** 약관 전문(SC-CMM-C000000, SC-CMM-D000000). 본문은 관리자에서 받아 넣습니다(TBD). */
export function SalesTermsScreen({ headerTitle, title, children, nav, className }: { headerTitle: string; title: string; children: ReactNode; nav?: SalesNavigation; className?: string }) {
  return (
    <SalesLayout className={className} title={headerTitle} close nav={nav}>
      <section className="flex min-h-[70dvh] flex-col"><h2 className="mb-3 text-center text-xl leading-normal font-bold break-keep">{title}</h2><div className="flex-1 rounded-md bg-card p-5 text-sm leading-normal whitespace-pre-line">{children}</div></section>
    </SalesLayout>
  );
}

/** 사용처 검색을 띄우는 자리. 앱의 사용처 검색 화면을 부르는 방식은 연동 규격 TBD입니다. */
export function LoungeFinderScreen({ nav, className }: { nav?: SalesNavigation; className?: string }) {
  return <SalesLayout className={className} title="사용처 검색" close nav={nav}><p className="grid min-h-[70dvh] place-items-center text-center text-xl leading-normal font-bold text-muted-foreground">The Lounge APP<br />사용처 검색 페이지 호출</p></SalesLayout>;
}
