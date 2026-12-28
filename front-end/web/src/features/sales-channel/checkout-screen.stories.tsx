import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { deviceDecorator, screenFill, screenParameters } from "../../dev/storybook/screen-story";
import { CartOptionSheet, CartScreen } from "./cart-screen";
import { CheckoutScreen } from "./checkout-screen";
import { CouponDialog } from "./coupon-dialog";
import { buyItem, cartItems, cartOptions, cartSummary, cartTotal, giftItem, paySummary, payTotal } from "./sales-content";

/** 판매채널 모바일 시안(Figma 5334-41797). PC 시안은 완료 표시가 없어 만들지 않았습니다. */
const meta = {
  title: "Screens/판매채널/장바구니·주문서",
  decorators: [deviceDecorator],
  parameters: { layout: "fullscreen", docs: { description: { component: "장바구니와 회원·비회원의 구매·선물 주문서, 쿠폰 등록입니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Cart: Story = { name: "장바구니", render: () => <CartScreen className={screenFill} items={cartItems} defaultSelected={["dining", "limousine", "esim"]} summary={cartSummary} total={cartTotal} />, parameters: screenParameters("8427-12235", "장바구니", ["SC-ORD-A010000"]) };
export const CartOption: Story = { name: "장바구니 · 옵션변경", render: () => <><CartScreen className={screenFill} items={cartItems} defaultSelected={["dining", "limousine", "esim"]} summary={cartSummary} total={cartTotal} /><CartOptionSheet open options={cartOptions} onClose={() => {}} /></>, parameters: screenParameters("8427-12948", "장바구니 · 옵션변경", ["SC-ORD-A010000"]) };
export const MemberGift: Story = { name: "회원 선물하기", render: () => <CheckoutScreen className={screenFill} purpose="gift" member={{ name: "홍길순" }} item={giftItem} summary={paySummary} total={payTotal} />, parameters: screenParameters("8427-13326", "회원 선물하기", ["SC-ORD-D010000"]) };
export const GuestGift: Story = { name: "비회원 선물하기", render: () => <CheckoutScreen className={screenFill} purpose="gift" defaultAgreed item={giftItem} promotion summary={paySummary} total={payTotal} />, parameters: screenParameters("8427-13668", "비회원 선물하기", ["SC-ORD-E010000"]) };
export const MemberBuy: Story = { name: "회원 구매", render: () => <CheckoutScreen className={screenFill} purpose="buy" member={{ name: "홍길순" }} item={buyItem} promotion summary={paySummary} total={payTotal} />, parameters: screenParameters("5736-29628", "회원 구매", ["SC-ORD-B010000"]) };
export const GuestBuy: Story = { name: "비회원 구매", render: () => <CheckoutScreen className={screenFill} purpose="buy" defaultAgreed item={buyItem} promotion summary={paySummary} total={payTotal} />, parameters: screenParameters("8347-52122", "비회원 구매", ["SC-ORD-C010000"]) };
export const Coupon: Story = { name: "쿠폰 등록", render: () => <><CheckoutScreen className={screenFill} purpose="buy" defaultAgreed item={buyItem} promotion summary={paySummary} total={payTotal} /><CouponDialog open onClose={() => {}} /></>, parameters: screenParameters("8347-52911", "쿠폰 등록", ["SC-ORD-F010000"]) };
export const CouponCard: Story = { name: "쿠폰 등록 · 카드번호 확인", render: () => <><CheckoutScreen className={screenFill} purpose="buy" defaultAgreed item={buyItem} promotion summary={paySummary} total={payTotal} /><CouponDialog open withCardNumber onClose={() => {}} /></>, parameters: screenParameters("8347-52911", "쿠폰 등록 · 카드번호 확인", ["SC-ORD-F010000"]) };
