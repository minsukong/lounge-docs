import type { ReactNode } from "react";
import { Button } from "@lounge/ui/button";
import { SubLayout } from "../../components/layout/sub-layout";

/** 약관 전문 화면(F-3). 본문은 관리자에서 받아 넣습니다(TBD). */
export function TermsDetailScreen({ title, effectiveDate, children, onClose, onAgree, className }: { title: string; effectiveDate: string; children: ReactNode; onClose?: () => void; onAgree?: () => void; className?: string }) {
  return (
    <SubLayout className={className} title={title} onClose={onClose ?? (() => {})} divided bodyClassName="pb-3" footer={<Button size="lg" onClick={onAgree}>동의</Button>}>
      <p className="mb-2 text-sm leading-normal text-bottom-menu-foreground">시행일 {effectiveDate}</p>
      <div className="flex-1 rounded-md bg-sidebar p-5 text-sm leading-normal whitespace-pre-line text-bottom-menu-foreground">{children}</div>
    </SubLayout>
  );
}
