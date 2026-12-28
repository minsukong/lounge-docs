import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { deviceDecorator, screenFill, screenParameters } from "../../dev/storybook/screen-story";
import { SalesMainScreen } from "./main-screen";
import { dealItems, salesFooter, salesHeading, salesHero, salesItems } from "./sales-content";

/** 판매채널 모바일 시안(Figma 5334-41797). PC 시안은 완료 표시가 없어 만들지 않았습니다. */
const meta = {
  title: "Screens/판매채널/메인",
  decorators: [deviceDecorator],
  parameters: { layout: "fullscreen", docs: { description: { component: "상품 배치 3종 × 바탕 2종과 타임딜 상태입니다. 어떤 배치를 쓸지는 채널별 운영 설정입니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const HeroGray: Story = { name: "큰 카드 · 회색 바탕", render: () => <SalesMainScreen className={screenFill} heroBanners={salesHero} heading={salesHeading} layout="hero" surface="gray" items={salesItems("hero")} cartCount={12} footer={salesFooter} />, parameters: screenParameters("5736-17192", "큰 카드 · 회색 바탕", ["SC-MAI-A000000"]) };
export const ListGray: Story = { name: "가로형 · 회색 바탕", render: () => <SalesMainScreen className={screenFill} heroBanners={salesHero} heading={salesHeading} layout="list" surface="gray" items={salesItems("list")} cartCount={12} footer={salesFooter} />, parameters: screenParameters("8001-67298", "가로형 · 회색 바탕", ["SC-MAI-A000000"]) };
export const GridGray: Story = { name: "두 줄 · 회색 바탕", render: () => <SalesMainScreen className={screenFill} heroBanners={salesHero} heading={salesHeading} layout="grid" surface="gray" items={salesItems("grid")} cartCount={12} footer={salesFooter} />, parameters: screenParameters("8001-68297", "두 줄 · 회색 바탕", ["SC-MAI-A000000"]) };
export const HeroWhite: Story = { name: "큰 카드 · 흰 바탕", render: () => <SalesMainScreen className={screenFill} heroBanners={salesHero} heading={salesHeading} layout="hero" surface="white" items={salesItems("hero")} cartCount={12} footer={salesFooter} />, parameters: screenParameters("8001-69583", "큰 카드 · 흰 바탕", ["SC-MAI-A000000"]) };
export const ListWhite: Story = { name: "가로형 · 흰 바탕", render: () => <SalesMainScreen className={screenFill} heroBanners={salesHero} heading={salesHeading} layout="list" surface="white" items={salesItems("list")} cartCount={12} footer={salesFooter} />, parameters: screenParameters("8001-69742", "가로형 · 흰 바탕", ["SC-MAI-A000000"]) };
export const GridWhite: Story = { name: "두 줄 · 흰 바탕", render: () => <SalesMainScreen className={screenFill} heroBanners={salesHero} heading={salesHeading} layout="grid" surface="white" items={salesItems("grid")} cartCount={12} footer={salesFooter} />, parameters: screenParameters("8001-69941", "두 줄 · 흰 바탕", ["SC-MAI-A000000"]) };
export const TimeDeal: Story = { name: "타임딜 (진행·예정·종료·품절)", render: () => <SalesMainScreen className={screenFill} heading={salesHeading} layout="hero" surface="gray" items={dealItems} cartCount={12} footer={salesFooter} />, parameters: screenParameters("8289-61114", "타임딜 (진행·예정·종료·품절)", ["SC-MAI-A000000"]) };
export const FooterOpen: Story = { name: "사업자 정보 펼침", render: () => <SalesMainScreen className={screenFill} heading={salesHeading} layout="list" surface="white" items={salesItems("list").slice(0, 2)} cartCount={12} footer={{ ...salesFooter, defaultOpen: true }} />, parameters: screenParameters("8427-60490", "사업자 정보 펼침", ["SC-MAI-A000000"]) };
export const SingleProduct: Story = { name: "상품이 하나인 채널", render: () => <SalesMainScreen className={screenFill} heading={salesHeading} layout="hero" surface="gray" items={salesItems("hero").slice(0, 1)} footer={salesFooter} />, parameters: screenParameters("5736-17192", "상품이 하나인 채널(가방 버튼 숨김)", ["SC-MAI-A000000"]) };
