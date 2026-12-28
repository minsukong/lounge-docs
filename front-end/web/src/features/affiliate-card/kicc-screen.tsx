import type { ReactNode } from "react";
import { Button } from "@lounge/ui/button";
import { SubLayout } from "../../components/layout/sub-layout";

/** KICC 카드 등록 창을 담는 화면(B-1). 연동 전에는 자리만 보여 줍니다(TBD). */
export function KiccScreen({ issuerName, children, onClose, onNext, className }: { issuerName: string; children?: ReactNode; onClose?: () => void; onNext?: () => void; className?: string }) {
  return (
    <SubLayout className={className} title={`카드 등록 · ${issuerName}`} onClose={onClose ?? (() => {})} footer={<Button size="lg" disabled={!onNext} onClick={onNext}>다음</Button>}>
      <div className="grid flex-1 place-content-center bg-muted text-lg font-medium text-muted-foreground">{children ?? "KICC 카드 등록 화면"}</div>
    </SubLayout>
  );
}
