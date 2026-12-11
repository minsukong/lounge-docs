import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LoungeIcon } from "./icon";
import { ArrowUpRight } from "lucide-react";
import { Spinner } from "./spinner";
import { Badge } from "./badge";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = { id: "components-badge", title: "Components/B/Badge", component: Badge, tags: ["autodocs"], args: { children: "안내" },
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-906", "Badge · 컴포넌트 가이드") },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => <div className="flex items-center gap-2"><Badge variant="secondary"><LoungeIcon name="badge-check" aria-hidden />Verified</Badge><Badge variant="outline">Bookmark<LoungeIcon name="bookmark" aria-hidden /></Badge></div> };
export const Secondary: Story = { args: { variant: "secondary" } };
export const Destructive: Story = { args: { variant: "destructive", children: "사용 중지" } };
export const Outline: Story = { args: { variant: "outline" } };

export const WithSpinner: Story = {
  render: () => <div className="flex gap-2"><Badge variant="destructive"><Spinner size="xs" />삭제 중</Badge><Badge variant="secondary">생성 중<Spinner size="xs" /></Badge></div>,
};
export const Link: Story = { render: () => <Badge render={<a href="#badge-link" />}>링크 열기<ArrowUpRight /></Badge> };
export const CustomColors: Story = {
  render: () => <div className="flex gap-2"><Badge className="bg-[#e7f1ff] text-[#085691]">파랑</Badge>
    <Badge className="bg-[#eaf6ec] text-[#285d33]">초록</Badge>
    <Badge className="bg-[#f0f9ff] text-[#0369a1]">하늘색</Badge>
    <Badge className="bg-[#faf5ff] text-[#7e22ce]">보라</Badge>
    <Badge className="bg-[#fdefec] text-[#8a240f]">빨강</Badge></div>,
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-980", "With icon"]) };
WithSpinner.parameters = { ...WithSpinner.parameters, design: figmaDesign(["5851-4709", "스피너 포함"]) };
Link.parameters = { ...Link.parameters, design: figmaDesign(["5851-4715", "링크"]) };
CustomColors.parameters = { ...CustomColors.parameters, design: figmaDesign(["5851-4724", "사용자 지정 색상"]) };
