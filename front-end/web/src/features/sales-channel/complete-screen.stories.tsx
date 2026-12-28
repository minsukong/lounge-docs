import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { deviceDecorator, screenFill, screenParameters } from "../../dev/storybook/screen-story";
import { CompleteScreen } from "./complete-screen";
import { VoucherScreen, VoucherSheet } from "./voucher";
import { orderNumber, pointBanner, voucher } from "./sales-content";

/** 판매채널 모바일 시안(Figma 5334-41797). PC 시안은 완료 표시가 없어 만들지 않았습니다. */
const meta = {
  title: "Screens/판매채널/주문 완료·이용권",
  decorators: [deviceDecorator],
  parameters: { layout: "fullscreen", docs: { description: { component: "주문 완료와 구매한 이용권 보기(시트·전체 화면)입니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Complete: Story = { name: "주문 완료", render: () => <CompleteScreen className={screenFill} orderNumber={orderNumber} productName="국내 라운지 이용권" banner={pointBanner} />, parameters: screenParameters("5737-3232", "주문 완료", ["SC-ORD-G010000"]) };
export const VoucherInSheet: Story = { name: "이용권 보기 · 시트", render: () => <><CompleteScreen className={screenFill} orderNumber={orderNumber} productName="국내 라운지 이용권" banner={pointBanner} /><VoucherSheet open voucher={voucher} onClose={() => {}} /></>, parameters: screenParameters("8347-63050", "이용권 보기 · 시트", ["SC-ORD-H010000"]) };
export const VoucherPage: Story = { name: "이용권 보기 · 전체 화면", render: () => <VoucherScreen className={screenFill} voucher={voucher} />, parameters: screenParameters("8347-61651", "이용권 보기 · 전체 화면", ["SC-ORD-H010000"]) };
