import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { deviceDecorator, screenFill, screenParameters } from "../../dev/storybook/screen-story";
import { searchBanners, searchCards } from "./affiliate-card-content";
import { SearchScreen } from "./search-screen";

const ia = ["FO-PLC-A020000"];
const meta = {
  title: "Screens/제휴카드/검색",
  component: SearchScreen,
  decorators: [deviceDecorator],
  args: { className: screenFill, total: "00", cards: searchCards, hasMore: true, onBack: fn(), onSearch: fn(), onSort: fn(), onMore: fn() },
  parameters: { layout: "fullscreen", ia, docs: { description: { component: "제휴카드 검색 화면입니다. 결과 수·상세검색 조건 값은 연동과 기획 확정 전이라 시안 문구 그대로입니다." } } },
} satisfies Meta<typeof SearchScreen>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "검색 첫 화면", args: { banners: searchBanners, cards: searchCards.slice(0, 3) }, parameters: screenParameters("8161-38198", "검색", ia) };
export const Filters: Story = {
  name: "상세검색 열림",
  args: { detailOpen: true, cards: searchCards.slice(1), filters: { issuer: ["BC카드", "삼성카드", "우리카드"], type: ["신용카드"] } },
  parameters: screenParameters("8161-33352", "상세검색", ia),
};
export const Results: Story = { name: "검색 결과 있음", args: { keyword: "123456", cards: searchCards.slice(1) }, parameters: screenParameters("8151-3278", "검색 결과 있음", ia) };
export const NoResults: Story = { name: "검색 결과 없음", args: { keyword: "123456", cards: [], hasMore: false }, parameters: screenParameters("8151-3552", "검색 결과 없음", ia) };
export const Sort: Story = {
  name: "정렬 선택", args: { cards: searchCards.slice(1) }, parameters: screenParameters("8151-3278", "정렬 선택(시안 없음, 기획서 FO-PLC-A010018)", ia),
  play: async ({ canvas, userEvent }) => { await userEvent.click(canvas.getByRole("button", { name: /정렬 바꾸기/ })); },
};
