import type { LoungeIconName } from "@lounge/ui/icon";

export type AllMenuLink = { label: string; href: string };
export type AllMenuCategory = { label: string; links: AllMenuLink[] };
export type AllMenuSns = { label: string; href: string; icon: LoungeIconName };

/**
 * 전체 메뉴 분류(Figma 공통 · 전체 메뉴). 시안에는 '이용권 구매'의 하위 메뉴만 있어
 * 나머지 분류의 하위 메뉴와 모든 이동 경로는 IA 확정 전까지 TBD입니다.
 */
export const allMenuCategories: AllMenuCategory[] = [
  {
    label: "이용권 구매",
    links: [
      "국내 라운지",
      "전세계 라운지",
      "마티나 라운지",
      "럭셔리 라운지",
      "공항 다이닝",
      "공항 커피",
      "K공항 리무진",
      "공항 직통열차",
      "패스트트랙",
      "더라운지 eSIM",
      "호텔 브런치",
    ].map((label, index) => ({ label, href: `#TBD-ticket-${index + 1}` })),
  },
  { label: "사용처 탐색", links: [] },
  { label: "제휴카드", links: [] },
  { label: "이벤트", links: [] },
  { label: "쿠폰북", links: [] },
  { label: "고객센터", links: [] },
  { label: "공항안내", links: [] },
  { label: "마이페이지", links: [] },
];

/** SNS 바로가기. 링크 주소는 TBD입니다. */
export const allMenuSns: AllMenuSns[] = [
  { label: "더라운지 유튜브", href: "#TBD-youtube", icon: "sns-youtube" },
  { label: "더라운지 블로그", href: "#TBD-blog", icon: "sns-blog" },
  { label: "더라운지 카카오톡 채널", href: "#TBD-kakao", icon: "sns-kakao" },
  { label: "더라운지 인스타그램", href: "#TBD-instagram", icon: "sns-instagram" },
];
