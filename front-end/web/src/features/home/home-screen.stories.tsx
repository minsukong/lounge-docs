import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { figmaDesign } from "@lounge/ui/figma-design";
import { sampleProducts } from "@lounge/ui/home-media";
import { AppDeviceFrame } from "../../dev/storybook/app-device-frame";
import { buyActions, esimProduct, homeContent, journeyHome } from "./home-content";
import { HomeScreen, type HomeScreenProps } from "./home-screen";

const { cards, journey } = journeyHome.personalization;
/** 비로그인 BEST 상품(Figma 01 · 비로그인) */
const bestProducts: HomeScreenProps["products"] = [
  { id: "world", name: "전세계 라운지 이용권", image: sampleProducts.worldLounge, price: 35000, priceSuffix: "부터", actions: buyActions },
  { id: "matina", name: "마티나 골드 이용권", image: sampleProducts.matina, price: 45000, originalPrice: 77000, discountRate: 42, actions: buyActions },
  { id: "train", name: "공항 직통열차 예매권", image: sampleProducts.expressTrain, price: 12000, originalPrice: 13000, discountRate: 8, actions: buyActions },
  esimProduct,
];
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
const common = { ...homeContent, onFavoriteChange: fn() };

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
      <HomeScreen {...args} className="h-full supports-[height:100dvh]:h-full" />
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
  args: { ...journeyHome, onFavoriteChange: common.onFavoriteChange, personalization: handlers },
};
export const CardRegistered: Story = {
  name: "카드 등록 후",
  args: { ...SignedIn.args!, personalization: { ...handlers, cards } } as HomeScreenProps,
};
export const JourneyRegistered: Story = {
  name: "여정 등록 후",
  args: { ...journeyHome, onFavoriteChange: common.onFavoriteChange, personalization: { ...handlers, ...journeyHome.personalization } } as HomeScreenProps,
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
