import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { deviceDecorator, screenFill, screenParameters } from "../../dev/storybook/screen-story";
import { GuestLookupScreen } from "./guest-lookup-screen";
import { HistoryScreen } from "./history-screen";
import { ReceiptScreen, ReceiptSheet } from "./receipt";
import { guestNotice, memberNotice, receipt, unusedOrder, usedOrder } from "./sales-content";

/** 판매채널 모바일 시안(Figma 5334-41797). PC 시안은 완료 표시가 없어 만들지 않았습니다. */
const meta = {
  title: "Screens/판매채널/주문·결제 내역",
  decorators: [deviceDecorator],
  parameters: { layout: "fullscreen", docs: { description: { component: "회원·비회원 주문 내역, 비회원 조회 정보 입력, 구매영수증입니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Member: Story = { name: "회원 내역", render: () => <HistoryScreen className={screenFill} member={{ name: "박희원", email: "examples@tlds.co.kr" }} notice={memberNotice} groups={[unusedOrder, usedOrder]} />, parameters: screenParameters("8427-24062", "회원 내역", ["SC-ORD-J010000"]) };
export const MemberEmpty: Story = { name: "회원 · 내역 없음", render: () => <HistoryScreen className={screenFill} member={{ name: "박희원", email: "examples@tlds.co.kr" }} notice={memberNotice} groups={[]} />, parameters: screenParameters("8427-24860", "회원 · 내역 없음", ["SC-ORD-J010000"]) };
export const ReceiptInSheet: Story = { name: "구매영수증 · 시트", render: () => <><HistoryScreen className={screenFill} member={{ name: "박희원", email: "examples@tlds.co.kr" }} notice={memberNotice} groups={[unusedOrder, usedOrder]} /><ReceiptSheet open receipt={receipt} onClose={() => {}} /></>, parameters: screenParameters("8427-23952", "구매영수증 · 시트", ["SC-ORD-J010000"]) };
export const ReceiptPage: Story = { name: "구매영수증 · 전체 화면", render: () => <ReceiptScreen className={screenFill} receipt={receipt} />, parameters: screenParameters("8427-24570", "구매영수증 · 전체 화면", ["SC-ORD-J010000"]) };
export const GuestLookup: Story = { name: "비회원 정보 입력", render: () => <GuestLookupScreen className={screenFill} notice={guestNotice} defaultCode="12345678" />, parameters: screenParameters("8427-25168", "비회원 정보 입력", ["SC-ORD-I010000"]) };
export const GuestUnused: Story = { name: "비회원 내역 · 미사용", render: () => <HistoryScreen className={screenFill} groups={[{ ...unusedOrder, products: unusedOrder.products.slice(0, 1) }]} />, parameters: screenParameters("8363-66763", "비회원 내역 · 미사용", ["SC-ORD-K010000"]) };
export const GuestUsed: Story = { name: "비회원 내역 · 사용", render: () => <HistoryScreen className={screenFill} groups={[usedOrder]} />, parameters: screenParameters("8363-67039", "비회원 내역 · 사용", ["SC-ORD-K010000"]) };
