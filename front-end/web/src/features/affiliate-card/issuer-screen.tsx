"use client";

import { AffiliateCardIssuerPicker, type AffiliateCardIssuer } from "@lounge/ui/affiliate-card";
import { Button } from "@lounge/ui/button";
import { LoungeIcon } from "@lounge/ui/icon";
import { Snackbar } from "@lounge/ui/toast";
import { useState } from "react";
import { ScreenHeading, SubHeaderActions, SubLayout } from "../../components/layout/sub-layout";

export type IssuerScreenProps = {
  selected?: AffiliateCardIssuer;
  /** loading: 카드사 확인 중, error: 불러오기 실패 */
  status?: "idle" | "loading" | "error";
  onBack?: () => void;
  onNext?: (issuer: AffiliateCardIssuer) => void;
  onRetry?: () => void;
  onViewCards?: () => void;
  className?: string;
};

/** 제휴카드 등록 1단계: 카드사 선택(A-1~A-3) */
export function IssuerScreen({ selected, status = "idle", onBack, onNext, onRetry, onViewCards, className }: IssuerScreenProps) {
  const [issuer, setIssuer] = useState(selected);
  const loading = status === "loading";
  return (
    <SubLayout
      className={className}
      title="제휴카드 등록"
      onBack={onBack ?? (() => {})}
      action={<SubHeaderActions />}
      notice={status === "error" && <Snackbar status="error" action={{ label: "재시도", onClick: onRetry }}>카드사 정보를 불러오지 못했어요. 잠시 후 다시 시도해주세요.</Snackbar>}
      footer={
        <Button size="lg" disabled={!issuer || loading} onClick={() => issuer && onNext?.(issuer)}>
          {loading && <LoungeIcon name="loader-circle" className="motion-safe:animate-spin" />}
          {loading ? "확인 중..." : "다음"}
        </Button>
      }
    >
      <ScreenHeading title="카드사를 선택해주세요" description="선택한 카드사에 맞는 방법으로 카드를 등록해드려요." className="mb-4" />
      <AffiliateCardIssuerPicker value={issuer} onChange={setIssuer} disabled={loading} />
      <Button variant="link" size="xs" className="mx-auto mt-4 underline underline-offset-4" onClick={onViewCards}>등록 가능한 제휴카드 보기</Button>
    </SubLayout>
  );
}
