import { AlertDialog } from "@lounge/ui/alert-dialog";

/** 내 정보에서 쓰는 확인 창 문구 모음. cancelLabel이 null이면 확인 버튼 하나입니다. */
export const myInfoAlerts = {
  unlink: { description: "네이버 로그인 수단을 해제하시겠습니까?", cancelLabel: "취소" },
  lastMethod: { description: "최소 1개의 로그인 수단이 필요합니다." },
  pinMismatch: { description: "간편비밀번호가 일치하지 않습니다.\n다시 시도해주세요." },
  otherIdentity: { description: "회원 본인 명의로만 정보를\n변경할 수 있습니다." },
  passwordLocked: { description: "현재 비밀번호를 5회 잘못 입력하여\n로그아웃됩니다.\n다시 로그인해주세요." },
  passwordChanged: { description: "비밀번호 변경이 완료되었습니다.\n다른 기기에서는 로그아웃됩니다." },
  smsOff: { description: "문자 알림을 해지하시겠습니까?", cancelLabel: "취소" },
  emailOn: { description: "이메일 수신에 동의하셨어요.\n(2026.12.16 15:30, 더라운지)" },
  useBiometric: { description: "생체인식(지문, 얼굴)으로 잠금 해제 기능을\n사용하시겠습니까?", cancelLabel: "취소" },
  withdraw: { description: "회원을 탈퇴하시겠습니까?", cancelLabel: "취소" },
  withdrawBlocked: { title: "탈퇴할 수 없어요", description: "진행 중인 주문·취소·환불 건이 있어\n탈퇴가 불가합니다.", cancelLabel: "주문 내역" },
  withdrawLoss: { description: "사용하지 않은 이용권 및 보내거나 받은\n선물이 있습니다.\n탈퇴 시 모두 소멸됩니다. 탈퇴하시겠습니까?", cancelLabel: "취소" },
  withdrawn: { description: "탈퇴처리가 완료되었습니다." },
} satisfies Record<string, { title?: string; description: string; cancelLabel?: string }>;

export function MyInfoAlert({ kind, open, onOpenChange, onCancel, onConfirm }: { kind: keyof typeof myInfoAlerts; open: boolean; onOpenChange?: (open: boolean) => void; onCancel?: () => void; onConfirm?: () => void }) {
  const { title = "알림", description, cancelLabel = null }: { title?: string; description: string; cancelLabel?: string | null } = myInfoAlerts[kind];
  return <AlertDialog open={open} title={title} description={description} cancelLabel={cancelLabel} confirmLabel="확인" onOpenChange={onOpenChange} onCancel={onCancel} onConfirm={onConfirm} />;
}
