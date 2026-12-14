import type * as React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LoungeIcon } from "./icon";
import { Header, HeaderAction, HeaderTextAction } from "./header";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/H–I/Header",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-3609", "Header · 컴포넌트 가이드"), contentWidth: 375, docs: { description: { component: "앱 화면 상단에서 서비스나 화면 제목과 탐색 동작을 보여줍니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const actions = <><HeaderAction icon="search" label="검색" /><HeaderAction icon="bell" unread label="새 알림" /></>;
const back = <button type="button" aria-label="뒤로" className="-me-1 grid size-6 place-items-center rounded-sm focus-visible:ring-2"><LoungeIcon name="chevron-left" aria-hidden className="size-6" /></button>;
export const Default: Story = { render: () => <div className="w-full">
  <Header variant="main" title="THE LOUNGE" action={<>{actions}<HeaderAction icon="cart" label="장바구니" /><HeaderAction icon="qr" label="보유 이용권 1개" count={1} /></>} />
</div> };
const main = <Header variant="main" title="THE LOUNGE" action={<>{actions}<HeaderAction icon="cart" label="장바구니" /><HeaderAction icon="qr" label="보유 이용권 1개" count={1} /></>} />;
const allMenu = <Header title="전체 메뉴" action={<><button type="button" aria-label="설정" className="grid size-6 place-items-center rounded-sm focus-visible:ring-2"><LoungeIcon name="settings" aria-hidden className="size-6" /></button>{actions}</>} />;
const sub = <Header title="페이지 제목" action={actions} />;
const sub2Depth = <Header title="페이지 제목" leading={back} action={actions} />;
const login = <Header title="페이지 제목" leading={back} />;
const guest = <Header variant="guest" title="THE LOUNGE" action={<><HeaderTextAction>주문조회</HeaderTextAction><HeaderAction icon="search" label="검색" /><HeaderAction icon="cart" label="장바구니" /></>} />;
const frame = (node: React.ReactNode) => <div className="w-full">{node}</div>;

export const Types: Story = { render: () => <div className="grid w-full gap-4">{main}{allMenu}{sub}{sub2Depth}{login}{guest}</div> };
export const AllMenu: Story = { name: "Type=All Menu", render: () => frame(allMenu) };
export const Sub: Story = { name: "Type=Sub", render: () => frame(sub) };
export const Sub2Depth: Story = { name: "Type=Sub 2Depth", render: () => frame(sub2Depth) };
export const Login: Story = { name: "Type=Login", render: () => frame(login) };
export const GuestOrderLookup: Story = { name: "Type=Guest Order Lookup", render: () => frame(guest) };

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-3813", "Header"]) };
Types.parameters = { ...Types.parameters, design: figmaDesign(["5851-11876", "헤더 · 사용 예시"]) };
