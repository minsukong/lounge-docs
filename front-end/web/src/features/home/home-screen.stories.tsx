import Image from "next/image";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { ArrowRight, Download } from "lucide-react";
import { BannerHighlight, bannerHeroBackgrounds } from "@lounge/ui/banner";
import { BottomMenu } from "@lounge/ui/bottom-menu";
import { Button } from "@lounge/ui/button";
import { figmaDesign } from "@lounge/ui/figma-design";
import { LoungeIcon } from "@lounge/ui/icon";
import { sampleBanners, sampleCards, sampleProducts } from "@lounge/ui/sample-media";
import { AppLayout } from "../../components/layout/app-layout";
import { MainHeader } from "../../components/layout/main-header";
import { QuickMenu } from "../../components/layout/quick-menu";
import { AppDeviceFrame } from "../../dev/storybook/app-device-frame";
import { HomeScreen, type HomeScreenProps } from "./home-screen";

/* ---------------- 예시 데이터(시안 문구 그대로, 운영 데이터 아님) ---------------- */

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

const buyActions = [{ label: "사용처", variant: "secondary" as const }, { label: "구매하기" }];
const esimProduct = { id: "esim", name: "더라운지 eSIM", image: sampleProducts.esim, price: 4600, priceSuffix: "부터" as const, badge: "최대 37% 할인", actions: [{ label: "구매 / 충전 하기" }] };
/** 비로그인 BEST 상품(Figma 01 · 비로그인) */
const bestProducts: HomeScreenProps["products"] = [
  { id: "world", name: "전세계 라운지 이용권", image: sampleProducts.worldLounge, price: 35000, priceSuffix: "부터", actions: buyActions },
  { id: "matina", name: "마티나 골드 이용권", image: sampleProducts.matina, price: 45000, originalPrice: 77000, discountRate: 42, actions: buyActions },
  { id: "train", name: "공항 직통열차 예매권", image: sampleProducts.expressTrain, price: 12000, originalPrice: 13000, discountRate: 8, actions: buyActions },
  esimProduct,
];
/** 로그인 추천 상품(Figma 02 · 로그인) */
const recommendedProducts: HomeScreenProps["products"] = [
  { id: "domestic", name: "국내라운지 이용권", image: sampleProducts.lounge, price: 35000, originalPrice: 89000, discountRate: 42, actions: buyActions },
  { id: "matina", name: "마티나 골드 이용권", image: sampleProducts.matina, price: 45000, originalPrice: 77000, discountRate: 42, actions: buyActions },
  { id: "world", name: "전세계 라운지 이용권", image: sampleProducts.worldLounge, price: 35000, priceSuffix: "부터", actions: buyActions },
  esimProduct,
];

function TicketAction({ label, issued }: { label: string; issued?: boolean }) {
  return (
    <Button size="xs" variant="outline" className="w-full justify-between bg-muted/50 text-sm">
      <span className="inline-flex items-center gap-1">
        <LoungeIcon name="ticket" size={18} aria-hidden className="text-primary" />
        {label}
      </span>
      {issued ? <ArrowRight aria-hidden /> : <Download aria-hidden />}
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
/** 출발 당일(Figma 00 · 구성 요소 참고 · 출발 당일): 주황 탑승권 */
const departureDay = {
  ...journey,
  tone: "today" as const,
  countdown: "여행 D-day",
  details: [
    { label: "출발", value: "T2" },
    { label: "체크인카운터", value: "H" },
    { label: "출국장", value: "3번" },
    { label: "탑승구", value: "222" },
  ],
};
const esim = { title: "더라운지 eSIM", remaining: "4.5GB 남음", total: "10GB", fraction: 0.45, updated: "29초전 업데이트", onRefresh: fn() };

const handlers = { onAddCard: fn(), onDiscoverCards: fn(), onAddJourney: fn() };
const common: Omit<HomeScreenProps, "personalization" | "products"> = {
  heroBanners,
  services,
  onFavoriteChange: fn(),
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
  ].map(([heading, text]) => ({ heading, text, artwork: "location" as const })),
};
const member = { name: "홍길동" };

/* ---------------- Story ---------------- */

const meta = {
  title: "Screens/메인/홈",
  component: HomeScreen,
  parameters: {
    ia: ["FO-MAI-A010000"],
    layout: "fullscreen",
    docs: { description: { component: "메인 홈 화면입니다. 비로그인은 서비스 메뉴 → 제휴카드 안내 → BEST 상품, 로그인은 내 카드·eSIM·항공편 → 서비스 메뉴 → 추천 서비스 순서입니다. 노출 상품, PC 제외 기능, GPS 연동은 기획 미정(IA 비고)입니다." } },
  },
  render: (args) => (
    <AppDeviceFrame>
      <AppLayout
        className="h-full supports-[height:100dvh]:h-full"
        header={<MainHeader currentMenu="#home" signedIn={Boolean(args.member)} ticketCount={args.member ? 1 : 0} unread />}
        footer={<BottomMenu items={[
          { label: "홈", href: "#home", kind: "home", current: true },
          { label: "사용처 탐색", href: "#locations", kind: "locations" },
          { label: "이용권 구매", href: "#ticket", kind: "ticket" },
          { label: "마이", href: "#account", kind: "account" },
          { label: "전체 메뉴", href: "#more", kind: "more" },
        ]} />}
        floating={<QuickMenu />}
      >
        <HomeScreen {...args} />
      </AppLayout>
    </AppDeviceFrame>
  ),
} satisfies Meta<typeof HomeScreen>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Guest: Story = {
  name: "비로그인",
  args: { ...common, products: bestProducts, personalization: { onAddCard: handlers.onAddCard, onDiscoverCards: handlers.onDiscoverCards } },
};
export const SignedIn: Story = {
  name: "로그인 · 카드 미등록",
  args: { ...common, member, products: recommendedProducts, personalization: handlers },
};
export const CardRegistered: Story = {
  name: "카드 등록 후",
  args: { ...SignedIn.args!, personalization: { ...handlers, cards } } as HomeScreenProps,
};
export const JourneyRegistered: Story = {
  name: "여정 등록 후",
  args: { ...SignedIn.args!, personalization: { ...handlers, cards, journey } } as HomeScreenProps,
};
export const DepartureDay: Story = {
  name: "출발 당일",
  args: { ...SignedIn.args!, personalization: { ...handlers, cards, journey: departureDay } } as HomeScreenProps,
};
export const EsimRegistered: Story = {
  name: "eSIM 등록 후",
  args: { ...SignedIn.args!, personalization: { ...handlers, cards, journey, esim } } as HomeScreenProps,
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Guest.parameters = { ...Guest.parameters, design: figmaDesign(["6083-24446", "01 · 비로그인"]) };
SignedIn.parameters = { ...SignedIn.parameters, design: figmaDesign(["6151-30592", "02 · 로그인"]) };
CardRegistered.parameters = { ...CardRegistered.parameters, design: figmaDesign(["6151-31468", "카드 등록 후"]) };
JourneyRegistered.parameters = { ...JourneyRegistered.parameters, design: figmaDesign(["6151-32582", "여정 등록 후"]) };
DepartureDay.parameters = { ...DepartureDay.parameters, design: figmaDesign(["6958-29051", "출발 당일 탑승권"]) };
EsimRegistered.parameters = { ...EsimRegistered.parameters, design: figmaDesign(["6151-33141", "이심 등록 후"]) };
