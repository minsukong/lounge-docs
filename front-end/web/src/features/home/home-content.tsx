import Image from "next/image";
import { Download, QrCode } from "lucide-react";
import { BannerHighlight, bannerHeroBackgrounds, bannerInfoBackgrounds } from "@lounge/ui/banner";
import { Button } from "@lounge/ui/button";
import { LoungeIcon } from "@lounge/ui/icon";
import { sampleBanners, sampleCards, sampleProducts } from "@lounge/ui/home-media";
import type { HomeScreenProps } from "./home-screen";

const heroTitle = (
  <>
    <b>돌아오는 공항</b>에서도
    <br />
    <BannerHighlight>해외라운지</BannerHighlight> 쉽게 찾기!
  </>
);
// 시안 첫 장은 파란 배경(#D8E4F3)이라 그 색부터 보여 줍니다.
const heroBanners: HomeScreenProps["heroBanners"] = [...bannerHeroBackgrounds.slice(2), ...bannerHeroBackgrounds.slice(0, 2)].map((background) => ({
  background, accent: "#2169EF", artwork: sampleBanners.heroArtwork, title: heroTitle, href: "#",
}));

const services: HomeScreenProps["services"] = [
  { label: "공항라운지", href: "#lounge", service: "lounge", badge: "인기" },
  { label: "공항다이닝", href: "#dining", service: "dining" },
  { label: "공항리무진", href: "#limousine", service: "limousine" },
  { label: "공항직통열차", href: "#train", service: "train" },
  { label: "더라운지eSIM", href: "#esim", service: "esim", badge: "New", badgeTone: "red" },
  { label: "패스트트랙", href: "#fast-track", service: "fast-track" },
  { label: "투어/티켓", href: "#tour", service: "tour" },
  { label: "호텔브런치", href: "#brunch", service: "brunch" },
  { label: "골프커피", href: "#golf-coffee", service: "golf-coffee" },
  { label: "공항커피", href: "#airport-coffee", service: "airport-coffee" },
  { label: "공항발렛", href: "#valet", service: "valet" },
  { label: "다락휴 호텔", href: "#hotel", service: "hotel" },
];

export const buyActions = [{ label: "사용처", variant: "secondary" as const }, { label: "구매하기" }];
export const esimProduct = { id: "esim", name: "더라운지 eSIM", image: sampleProducts.esim, price: 4600, priceSuffix: "부터" as const, badge: "최대 37% 할인", actions: [{ label: "구매 / 충전 하기" }] };
/** 로그인 추천 상품(Figma 02 · 로그인) */
const recommendedProducts: HomeScreenProps["products"] = [
  { id: "domestic", name: "국내라운지 이용권", image: sampleProducts.lounge, price: 35000, originalPrice: 89000, discountRate: 42, actions: buyActions },
  { id: "matina", name: "마티나 골드 이용권", image: sampleProducts.matina, price: 45000, originalPrice: 77000, discountRate: 42, actions: buyActions },
  { id: "world", name: "전세계 라운지 이용권", image: sampleProducts.worldLounge, price: 35000, priceSuffix: "부터", actions: buyActions },
  esimProduct,
];

function TicketAction({ label, issued }: { label: string; issued?: boolean }) {
  return (
    <Button size="xs" variant="ghost" className="w-full justify-between bg-sidebar px-3 text-sm [&_svg:not([class*='size-'])]:size-[1.125rem]">
      <span className="inline-flex items-center gap-1">
        <LoungeIcon name="ticket-fill" size={18} aria-hidden className="text-primary" />
        {label}
      </span>
      {issued ? <QrCode aria-hidden strokeWidth={1.5} /> : <Download aria-hidden strokeWidth={1.5} />}
    </Button>
  );
}
const cards = [
  { id: "sh", name: "신한카드 The BEST-F (SKYPASS)", image: sampleCards.shinhan, allowance: "회수 제한 없음", uses: "사용 5회", action: <TicketAction label="전세계 라운지 받기" /> },
  { id: "samsung", name: "메리어트 본보이 더 프레스티지™ 삼성카드", image: sampleCards.marriott, allowance: "월 6회 / 연 12회", uses: "사용 3회", action: <TicketAction label="이용권 보기" issued /> },
  { id: "woori", name: "우리카드 다이너스클럽 포인트", image: sampleCards.diners, allowance: "월 6회 / 연 12회", uses: "사용 3회", action: <TicketAction label="이용권 받기" /> },
].map(({ image, ...card }) => ({ ...card, artwork: <Image unoptimized width={68} height={107} src={image} alt="" /> }));

const journey = {
  passenger: "GIL DONG HONG",
  passLabel: "BOARDING PASS",
  countdown: "여행 D-7",
  date: "2026.10.01 14:00",
  flight: "OZ745",
  from: "ICN 인천",
  to: "MEL 멜버른",
  details: [
    { label: "출발", value: "T1" },
    { label: "체크인카운터", value: "H" },
    { label: "출국장", value: "3번" },
    { label: "탑승구", value: "(-)" },
  ],
};
export const homeContent: Omit<HomeScreenProps, "personalization" | "products"> = {
  heroBanners,
  services,
  pointBanners: [{ heading: "광고 보고 포인트 받기", text: "매일 선물상자 열고 포인트 받아가세요.", artwork: "points" }],
  adBanners: sampleBanners.ads.map((ad) => ({ ...ad, href: "#" })),
  infoMenu: [
    { label: "공지사항", href: "#notice", kind: "notice" },
    { label: "제휴문의", href: "#partner", kind: "partner" },
    { label: "고객센터", href: "#support", kind: "support" },
    { label: "이용안내", href: "#guide", kind: "guide" },
  ],
  locationBanners: [
    ["인천국제공항 라운지 위치", "탑승게이트에서 가까운 라운지는 어디?"],
    ["김포국제공항 라운지 위치", "출발 전 잠깐 쉬어갈 라운지를 찾아보세요."],
    ["김해국제공항 라운지 위치", "국제선 출국장 근처 라운지를 안내해요."],
  ].map(([heading, text], index) => ({ heading, text, artwork: "location" as const, background: bannerInfoBackgrounds[index] })),
};
/** UI 단계의 고정 콘텐츠. 실제 로그인 상태나 회원 정보로 사용하지 않습니다. */
export const journeyHome = {
  ...homeContent,
  member: { name: "홍길동" },
  products: recommendedProducts,
  personalization: { cards, journey },
} satisfies HomeScreenProps;
