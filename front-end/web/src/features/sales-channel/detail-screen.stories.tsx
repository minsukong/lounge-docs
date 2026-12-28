import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { deviceDecorator, screenFill, screenParameters } from "../../dev/storybook/screen-story";
import { ProductOptionSheet, SalesDetailScreen } from "./detail-screen";
import { LoungeFinderScreen } from "./sales-webview-screens";
import { dealSeconds, detailNotice, productOptions, salesDetail } from "./sales-content";

/** 판매채널 모바일 시안(Figma 5334-41797). PC 시안은 완료 표시가 없어 만들지 않았습니다. */
const meta = {
  title: "Screens/판매채널/상품 상세",
  decorators: [deviceDecorator],
  parameters: { layout: "fullscreen", docs: { description: { component: "상단 안내 띠, 사용처 보기 버튼, 타임딜, 옵션 선택 시트와 외부로 여는 화면 자리입니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "기본 (안내 띠)", render: () => <SalesDetailScreen className={screenFill} {...salesDetail} notice={detailNotice} />, parameters: screenParameters("8192-44411", "기본 (안내 띠)", ["SC-MAI-B010000"]) };
export const LoungeFinder: Story = { name: "사용처 보기 버튼", render: () => <SalesDetailScreen className={screenFill} {...salesDetail} loungeFinder />, parameters: screenParameters("8219-60798", "사용처 보기 버튼", ["SC-MAI-B010000"]) };
export const Options: Story = { name: "상품 옵션 선택", render: () => <><SalesDetailScreen className={screenFill} {...salesDetail} benefit={{ ...salesDetail.benefit!, title: "혜택 안내" }} /><ProductOptionSheet open options={productOptions} onClose={() => {}} /></>, parameters: screenParameters("8219-51744", "상품 옵션 선택", ["SC-MAI-B010000"]) };
export const TimeDeal: Story = { name: "타임딜", render: () => <SalesDetailScreen className={screenFill} {...salesDetail} dealSeconds={dealSeconds} loungeFinder />, parameters: screenParameters("8465-65864", "타임딜", ["SC-MAI-B010000"]) };
export const Finder: Story = { name: "사용처 검색 호출 자리", render: () => <LoungeFinderScreen className={screenFill} />, parameters: screenParameters("8427-26929", "사용처 검색 호출 자리", ["SC-MAI-B010000"]) };
