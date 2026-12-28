import type { ComponentProps } from "react";
import { AlertDialog } from "@lounge/ui/alert-dialog";
import { LoungeIcon } from "@lounge/ui/icon";

type AlertContent = Pick<ComponentProps<typeof AlertDialog>, "title" | "description" | "cancelLabel" | "confirmLabel" | "media" | "destructive"> & { linkLabel?: string };
const warning = <LoungeIcon name="circle-alert" strokeWidth={1.5} />;

/** 제휴카드 등록·이용권·관리에서 쓰는 확인 창 문구 모음. 오류코드는 연동 때 실제 값으로 바뀝니다. */
export const affiliateCardAlerts = {
  registrationCancelled: { title: "카드 등록이 완료되지 않았어요", description: "카드 등록 창을 닫아 등록이 취소됐어요.\n다시 등록하려면 [다시 시도]를 눌러주세요.", cancelLabel: "카드사 다시 선택", confirmLabel: "다시 시도" },
  registrationFailed: { media: warning, title: "카드를 확인할 수 없어요", description: "카드사에서 카드 정보를 확인하지 못했어요.\n입력한 정보를 확인한 뒤 다시 시도해주세요.\n오류코드 : (PG 응답 코드)", cancelLabel: "카드사 다시 선택", confirmLabel: "다시 시도" },
  cameraPermission: { title: "카메라 접근 권한이 필요해요", description: "카드를 스캔하려면 설정에서\n카메라 권한을 허용해주세요.", cancelLabel: "직접 입력", confirmLabel: "설정으로 이동" },
  issuerMismatch: { title: "선택한 카드사와 달라요", description: "스캔한 카드는 신한카드로 확인돼요.\n삼성카드를 선택하셨어요.", cancelLabel: "카드사 다시 선택", confirmLabel: "다시 스캔" },
  notAffiliate: { title: "등록 가능한 제휴카드가 아니에요", description: "입력한 카드로 등록할 수 있는 제휴카드가 없어요.\n신규 출시 카드는 반영까지 시간이 걸릴 수 있어요.", cancelLabel: "제휴카드 보기", confirmLabel: "다시 입력", linkLabel: "1:1 문의" },
  wrongSecret: { title: "카드 정보를 확인할 수 없어요", description: "카드사에서 카드 정보를 확인하지 못했어요.\n입력한 비밀번호 또는 CVC를 다시 확인해주세요.\n\n비밀번호를 여러 번 틀리면 카드사에서\n카드 사용이 제한될 수 있어요.", cancelLabel: null, confirmLabel: "다시 입력" },
  paymentFailed: { media: warning, title: "결제하지 못했어요", description: "결제가 완료되지 않아 이용권이 발급되지 않았어요.\n다시 시도하거나 본인 이용권만 받을 수 있어요.\n오류코드 : (PG 응답 코드)", cancelLabel: "본인만 받기", confirmLabel: "다시 시도" },
  limitExceeded: { media: warning, title: "이용권을 받을 수 없어요", description: "카드사 사용 가능 횟수를 초과했습니다.\n오류코드 : E1023", cancelLabel: "FAQ로 가기", confirmLabel: "확인" },
  temporaryError: { media: warning, title: "이용권을 받을 수 없어요", description: "일시적인 오류로 이용권을 받지 못했어요.\n잠시 후 다시 시도해주세요.\n오류코드 : E9001", cancelLabel: null, confirmLabel: "확인" },
  deleteCard: {
    title: "카드를 삭제할까요?", destructive: true, cancelLabel: "취소", confirmLabel: "삭제",
    description: <><b>메리어트 본보이 더 프레스티지</b> (4321){"\n"}삭제하면 이 카드의 혜택을 받을 수 없어요.{"\n"}다시 이용하려면 카드를 새로 등록해야 해요.{"\n"}<span className="font-medium text-destructive">간편결제 등록도 함께 해지되어,{"\n"}결제 시 이 카드로 간편결제할 수 없어요.</span>{"\n"}대표카드를 삭제하면 <b>하나카드 JADE Classic</b>(5521)이 일반결제 대표카드로 설정돼요.</>,
  },
  deleteBlocked: { title: "지금은 삭제할 수 없어요", description: <>이 카드로 받은 사용 전 이용권이 있어요.{"\n"}<b>전세계 라운지 이용권 · 남은 시간 18:55:21</b>{"\n"}이용권을 사용하거나 취소한 뒤 다시 삭제해주세요.</>, cancelLabel: "닫기", confirmLabel: "이용권 보기" },
} satisfies Record<string, AlertContent>;

export function AffiliateCardAlert({ kind, open, onOpenChange, onCancel, onConfirm, onLink }: {
  kind: keyof typeof affiliateCardAlerts;
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  onCancel?: () => void;
  onConfirm?: () => void;
  onLink?: () => void;
}) {
  const { linkLabel, ...content }: AlertContent = affiliateCardAlerts[kind];
  return <AlertDialog {...content} open={open} onOpenChange={onOpenChange} onCancel={onCancel} onConfirm={onConfirm} link={linkLabel ? { label: linkLabel, onClick: onLink ?? (() => {}) } : undefined} />;
}
