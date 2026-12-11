import { ArrowUpRight } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LoungeIcon } from "./icon";
import { IconButton } from "./icon-button";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/H–I/Icon Button",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-3929", "Icon Button · 컴포넌트 가이드"), docs: { description: { component: "닫기, 검색, 더보기처럼 의미를 쉽게 알아볼 수 있는 아이콘 동작에 사용합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <IconButton label="추가"><LoungeIcon name="circle-fading-plus" aria-hidden /></IconButton> };
export const Sizes: Story = { render: () => <div className="flex flex-wrap items-center gap-3">{(["xs", "sm", "default", "lg"] as const).map((size, index) => <div key={size} className="grid justify-items-center gap-2"><IconButton label="바로가기" size={size}><ArrowUpRight aria-hidden /></IconButton><small>{["가장 작게", "작은 크기", "기본", "큰 크기"][index]}</small></div>)}</div> };
export const Variants: Story = { render: () => <div className="flex items-center gap-3">{(["default", "secondary", "outline", "ghost", "destructive"] as const).map(variant => <IconButton key={variant} variant={variant} round label="추가"><LoungeIcon name="circle-fading-plus" aria-hidden /></IconButton>)}</div> };

export const Icon: StoryObj<typeof meta> = {
  render: () => (
    <IconButton variant="secondary" label="추가"><LoungeIcon name="circle-fading-plus" /></IconButton>
  ),
};

export const Rounded: StoryObj<typeof meta> = {
  render: () => (
    <IconButton variant="secondary" label="위로"><LoungeIcon name="arrow-up" /></IconButton>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-3999", "Icon Button"]) };
Sizes.parameters = { ...Sizes.parameters, design: figmaDesign(["5851-11906", "크기"]) };
Icon.parameters = { ...Icon.parameters, design: figmaDesign(["5851-11921", "아이콘"]) };
Rounded.parameters = { ...Rounded.parameters, design: figmaDesign(["5851-11927", "둥근 모서리"]) };
