import type { ReactNode } from "react";
import type { AffiliateCardIssuer } from "@lounge/ui/affiliate-card";
import type { PassKind } from "@lounge/ui/pass";

/** 화면에 보여 줄 제휴카드 한 장. 실제 카드번호 형식·마스킹 규칙은 API 계약 때 정합니다(TBD). */
export type AffiliateCard = {
  id: string;
  name: string;
  issuer: AffiliateCardIssuer;
  /** "삼성카드 · 4321"처럼 카드사와 끝 4자리 */
  detail: string;
  /** 세로 이미지(목록) */
  image: string;
  /** 가로 이미지(크게 보기). 없으면 세로 이미지를 씁니다. */
  wideImage?: string;
};

export type CardPass = {
  id: string;
  kind: PassKind;
  title: string;
  description?: ReactNode;
  uses?: string;
  issued?: boolean;
};

export type MyCard = AffiliateCard & {
  maskedNumber: string;
  /** 간편결제 등록 상태. reregister면 '간편결제 재등록 필요' 배지가 붙습니다. */
  simplePay?: "ready" | "reregister";
  primary?: boolean;
  /** 결제에 쓸 수 없을 때 안내(재등록하기 버튼과 함께) */
  paymentIssue?: string;
  passes: CardPass[];
  notices?: ReactNode[];
  noticeWarning?: string;
  /** 카드를 누르면 보이는 뒷면 혜택 요약 */
  backSummary?: string[];
};
