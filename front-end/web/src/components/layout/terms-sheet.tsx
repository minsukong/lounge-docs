import type { ReactNode } from "react";
import { Button } from "@lounge/ui/button";
import { DrawerSheet } from "@lounge/ui/drawer";

/** 약관 전문 시트(가운데 제목 + 시행일 + 스크롤 본문 + 확인). 본문은 관리자에서 받아 넣습니다(TBD). */
export function TermsSheet({ open, title, effectiveDate, children, onClose }: { open: boolean; title: string; effectiveDate: string; children: ReactNode; onClose: () => void }) {
  return (
    <DrawerSheet open={open} onClose={onClose} align="center" className="h-[90%]" title={<span className="text-xl">{title}</span>} description={<span className="text-xs">시행일 {effectiveDate}</span>} footer={<Button size="lg" onClick={onClose}>확인</Button>}>
      <div className="text-sm leading-normal whitespace-pre-line">{children}</div>
    </DrawerSheet>
  );
}
