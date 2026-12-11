export type MainMenuItem = { label: string; href: string };

/** 메인 화면 상단 메뉴 탭(Figma 공통 · 바텀, 플로팅 구성의 menu). 이동 경로는 IA 확정 전까지 TBD입니다. */
export const mainMenuItems: MainMenuItem[] = [
  "라운지",
  "공항F&B",
  "공항교통",
  "해외이심",
  "투어·티켓",
  "호텔",
  "골프",
  "이벤트",
  "공항할인쿠폰",
].map((label, index) => ({ label, href: `#TBD-main-menu-${index + 1}` }));
