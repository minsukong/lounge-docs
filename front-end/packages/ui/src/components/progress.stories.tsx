import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Progress } from "./progress";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

function Example({ value }: { value: number }) {
  return <div className="grid w-full max-w-96 gap-3">
    <div className="flex justify-between gap-2 text-sm font-medium"><span>Upload progress</span><span>{value}%</span></div>
    <div className="flex h-3 items-center"><Progress aria-label="업로드 진행률" value={value} max={100} /></div>
  </div>;
}
const meta = {
  title: "Components/P–R/Progress",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-5767", "Progress · 컴포넌트 가이드"), docs: { description: { component: "진행 레이블과 값 아래에 완료된 비율을 표시합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <Example value={66} /> };
export const Complete: Story = { render: () => <Example value={100} /> };

export const Controlled: StoryObj<typeof meta> = {
  render: function ControlledProgress() {
    const [value, setValue] = useState(66);
    return <div className="grid max-w-96 gap-4"><Example value={value} /><input type="range" aria-label="진행률" value={value} onChange={event => setValue(Number(event.target.value))} /></div>;
  },
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-5791", "Group"]) };
Controlled.parameters = { ...Controlled.parameters, design: figmaDesign(["5851-15015", "외부 상태로 제어"]) };
