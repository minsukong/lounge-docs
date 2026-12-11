import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { NavigationMenu } from "./navigation-menu";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/K–N/Navigation Menu",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-5097", "Navigation Menu · 컴포넌트 가이드"), docs: { description: { component: "서비스나 사이트의 주요 목적지 사이를 이동합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <div className="grid w-fit gap-4 bg-background p-6">{[false,true].map(current => <section key={String(current)} className="grid gap-4 [&_a]:w-[100px] [&_a]:bg-primary/20"><span>{current ? "Active + Focus" : "Focus"}</span><NavigationMenu items={[{label:"라운지",href:"#lounge",current}]} /></section>)}</div> };

export const Dropdown: Story = { tags: ["open-state"],
  render: () => <NavigationMenu defaultOpen="시작하기" items={[
    { label: "시작하기", children: [
      { label: "라운지", href: "#lounge" },
      { label: "설치", href: "#install" },
      { label: "사용 방법", href: "#usage" },
    ] },
    { label: "컴포넌트", href: "#components" }, { label: "문서", href: "#docs" },
  ]} />,
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-5159", "Navigation Menu · Focus 검토"]) };
Dropdown.parameters = { ...Dropdown.parameters, design: figmaDesign(["5851-14528", "기본 예시"]) };
