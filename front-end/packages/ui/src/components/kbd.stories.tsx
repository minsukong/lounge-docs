import { Info } from "lucide-react";
import { Button } from "./button";
import { Tooltip } from "./tooltip";
import { InputGroup } from "./input-group";
import { LoungeIcon } from "./icon";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Kbd } from "./kbd";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/K–N/Kbd",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-4614", "Kbd · 컴포넌트 가이드"), docs: { description: { component: "지원하는 키보드 단축키 또는 키 조합을 보조 표기로 표시합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <p className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">Use <Kbd>Ctrl+B</Kbd><Kbd>Ctrl+K</Kbd> to open the command palette</p> };

export const WithButton: StoryObj<typeof meta> = {
  render: () => (
    <Button variant="outline">동의<Kbd>⏎</Kbd></Button>
  ),
};

export const WithTooltip: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <div className="flex gap-2"><Tooltip defaultOpen label="저장" description={<>변경 사항 저장 <Kbd>S</Kbd></>} /><Tooltip label="인쇄" description={<Kbd>⌘ P</Kbd>} /></div>
  ),
};

export const WithInputGroup: StoryObj<typeof meta> = {
  render: () => (
    <InputGroup className="max-w-sm"><LoungeIcon name="search" /><input aria-label="검색" placeholder="검색…" /><Kbd>⌘ K</Kbd><Info aria-hidden className="text-muted-foreground" /></InputGroup>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-4638", "Kbd group"]) };
WithButton.parameters = { ...WithButton.parameters, design: figmaDesign(["5851-13730", "버튼"]) };
WithTooltip.parameters = { ...WithTooltip.parameters, design: figmaDesign(["5851-13741", "툴팁"]) };
WithInputGroup.parameters = { ...WithInputGroup.parameters, design: figmaDesign(["5851-13749", "입력 그룹"]) };
