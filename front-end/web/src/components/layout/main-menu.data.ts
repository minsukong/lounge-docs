export type MainMenuItem = { label: string; href: string };

/**
 * 메인 화면 상단 메뉴 탭(GNB). Figma 메인 시안(6083-24446)대로 맨 앞에 '홈'이 있고, 홈 화면에서 선택 상태입니다.
 * 홈 주소는 하단 메뉴와 같은 "#home", 나머지 이동 경로는 IA 확정 전까지 TBD입니다.
 */
export const mainMenuItems: MainMenuItem[] = [
  { label: "홈", href: "#home" },
  ...[
    "라운지",
    "공항F&B",
    "공항교통",
    "해외이심",
    "투어·티켓",
    "호텔",
    "골프",
    "이벤트",
    "공항할인쿠폰",
  ].map((label, index) => ({ label, href: `#TBD-main-menu-${index + 1}` })),
];
