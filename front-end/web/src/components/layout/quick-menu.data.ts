import type { LoungeIconName } from "@lounge/ui/icon";

export type QuickMenuItem = { label: string; href: string; icon: LoungeIconName };

/** 퀵 메뉴 항목(Figma 공통 · 퀵 메뉴). 이동 경로는 IA 확정 전까지 TBD입니다. */
export const quickMenuItems: QuickMenuItem[] = [
  { label: "이용권함", href: "#TBD-ticket-box", icon: "quick-ticket-box" },
  { label: "내 항공편", href: "#TBD-my-flight", icon: "quick-flight" },
  { label: "1:1 문의", href: "#TBD-inquiry", icon: "quick-inquiry" },
  { label: "공항안내", href: "#TBD-airport", icon: "quick-airport" },
];
