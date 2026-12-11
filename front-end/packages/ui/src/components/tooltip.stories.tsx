import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Save } from "lucide-react";
import { Kbd } from "./kbd";
import { Tooltip } from "./tooltip";
import { figmaDesign } from "../dev/figma-design";

const sides = [["left", "Left"], ["top", "Top"], ["bottom", "Bottom"], ["right", "Right"]] as const;
function Example({defaultOpen}: {defaultOpen?: boolean}) {
  return <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-16 px-28 py-14">
    {sides.map(([side, label]) => <Tooltip key={side} side={side} label={label} description="Add to library" defaultOpen={defaultOpen} />)}
  </div>;
}
const meta = {
  title: "Components/T/Tooltip",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "트리거를 가리키거나 키보드로 포커스하면 방향에 맞춘 화살표와 함께 짧은 설명이 나타납니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <Example /> };
export const Placements: Story = { tags: ["open-state"], render: () => <Example defaultOpen /> };

export const WithKeyboardShortcut: Story = { tags: ["open-state"], render: () => <Tooltip defaultOpen label="저장" triggerContent={<Save size={16} />} description={<>변경 사항 저장 <Kbd>S</Kbd></>} /> };
export const DisabledButton: Story = { tags: ["open-state"], render: () => <Tooltip defaultOpen disabled label="비활성" description="현재 이 기능을 사용할 수 없습니다." /> };

// Figma 원본 프레임 연결(Storybook Design 탭)
Placements.parameters = { ...Placements.parameters, design: figmaDesign(["5843-7826", "Tooltip"]) };
WithKeyboardShortcut.parameters = { ...WithKeyboardShortcut.parameters, design: figmaDesign(["5851-17259", "키보드 단축키 포함"]) };
DisabledButton.parameters = { ...DisabledButton.parameters, design: figmaDesign(["5851-17265", "비활성 버튼"]) };
