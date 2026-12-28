import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LoungeIcon } from "./icon";
import { SalesChannelAccountActions, SalesChannelCartButton, SalesChannelHeader } from "./sales-channel-header";
import { Button } from "./button";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const back = (
  <Button variant="ghost" size="icon-sm" aria-label="뒤로">
    <LoungeIcon name="chevron-left" className="size-6" />
  </Button>
);
const home = (
  <Button variant="ghost" size="icon-sm" aria-label="홈">
    <LoungeIcon name="house" className="size-6" />
  </Button>
);
const cart = <SalesChannelCartButton countLabel="9+" aria-label="장바구니, 상품 9개 이상" />;
const menu = (
  <Button variant="ghost" size="icon-sm" aria-label="더보기">
    <LoungeIcon name="ellipsis-vertical" className="size-6" />
  </Button>
);
const meta = {
  title: "Components/S/Sales Channel Header",
  component: SalesChannelHeader,
  tags: ["autodocs"],
  args: {
    title: "THE LOUNGE",
    variant: "main",
    action: (
      <>
        {cart}
        {menu}
      </>
    ),
  },
  decorators: [
    (Story, ctx) => (
      <div
        style={{ maxWidth: ctx.args.surface === "desktop" ? undefined : 375 }}
      >
        <Story />
      </div>
    ),
  ],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-6296", "Sales Channel Header · 컴포넌트 가이드") },
} satisfies Meta<typeof SalesChannelHeader>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">모바일 메인</h3><Story /></section>],};
export const Member: Story = { args: { variant: "member" } };
export const Sub: Story = {
  args: {
    variant: "sub",
    title: "화면 타이틀",
    leading: back,
    action: (
      <>
        {cart}
        {home}
      </>
    ),
  },
};
export const Checkout: Story = {
  args: {
    variant: "checkout",
    title: "화면 타이틀",
    leading: back,
    action: home,
  },
};
function DesktopActions({ member = false }: { member?: boolean }) {
  return (
    <>
      {cart}
      <SalesChannelAccountActions member={member} />
    </>
  );
}

export const Desktop: Story = {
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">PC 메인 · 실제 크기 · 좌측 일부</h3><div className="w-full max-w-[904px] overflow-hidden"><div className="w-[1919px]"><Story /></div></div></section>],
  args: { surface: "desktop", action: <DesktopActions /> },
};
export const DesktopMain: Story = { args: { surface: "desktop", action: <DesktopActions /> } };

export const DesktopMember: Story = {
  args: { surface: "desktop", variant: "member", action: <DesktopActions member /> },
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-6401", "모바일 메인"]) };
Member.parameters = { ...Member.parameters, design: figmaDesign(["5851-15880", "모바일 · 회원"]) };
Sub.parameters = { ...Sub.parameters, design: figmaDesign(["5851-15895", "모바일 · 하위 화면"]) };
Checkout.parameters = { ...Checkout.parameters, design: figmaDesign(["5851-15912", "모바일 · 결제"]) };
Desktop.parameters = { ...Desktop.parameters, design: figmaDesign(["5843-6416", "PC 메인 · 실제 크기 · 좌측 일부"]) };
DesktopMain.parameters = { ...DesktopMain.parameters, design: figmaDesign(["5851-15781", "PC · 메인"]) };
DesktopMember.parameters = { ...DesktopMember.parameters, design: figmaDesign(["5851-15820", "PC · 회원"]) };
