import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { deviceDecorator, screenFill, screenParameters } from "../../dev/storybook/screen-story";
import { InquiryScreen } from "./inquiry-screen";
import { SalesTermsScreen } from "./sales-webview-screens";
import { orderedProduct } from "./sales-content";

/** 판매채널 모바일 시안(Figma 5334-41797). PC 시안은 완료 표시가 없어 만들지 않았습니다. */
const meta = {
  title: "Screens/판매채널/문의·약관",
  decorators: [deviceDecorator],
  parameters: { layout: "fullscreen", docs: { description: { component: "1:1 문의하기(회원·비회원)와 약관 전문 화면입니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Member: Story = { name: "회원 문의하기", render: () => <InquiryScreen className={screenFill} member product={orderedProduct} />, parameters: screenParameters("8363-67645", "회원 문의하기", ["SC-CMM-A000000"]) };
export const Guest: Story = { name: "비회원 문의하기", render: () => <InquiryScreen className={screenFill} product={orderedProduct} defaultAgreed />, parameters: screenParameters("8363-67859", "비회원 문의하기", ["SC-CMM-B000000"]) };
export const Terms: Story = { name: "개인정보 약관 전문", render: () => <SalesTermsScreen className={screenFill} headerTitle="개인정보처리방침" title="개인정보 해외 제3자 제공 동의">개인정보 해외 제3자 제공 동의<br />약관 내용</SalesTermsScreen>, parameters: screenParameters("8427-27145", "개인정보 약관 전문", ["SC-CMM-C000000"]) };
