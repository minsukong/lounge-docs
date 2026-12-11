import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { RangeSlider, Slider } from "./slider";
import { figmaDesign, figmaFrame } from "../dev/figma-design";


const meta = {
  title: "Components/S/Slider",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-6975", "Slider · 컴포넌트 가이드"), docs: { description: { component: "4px 트랙 위에서 값 하나 또는 여러 범위 끝점을 조정합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <RangeSlider className="max-w-80" min={0} max={100} defaultValue={[38,63]} thumbLabels={["시작", "끝"]} /> };
export const MultipleThumbs: Story = { render: () => <RangeSlider className="max-w-80" defaultValue={[10,50,90]} thumbLabels={["최소", "중간", "최대"]} /> };
export const Vertical: Story = { render: () => <RangeSlider orientation="vertical" defaultValue={[25,75]} thumbLabels={["최소", "최대"]} /> };
export const Disabled: Story = { render: () => <RangeSlider disabled defaultValue={[30,70]} thumbLabels={["최소", "최대"]} /> };
export const Single: Story = { render: () => <Slider className="max-w-80" aria-label="음량" defaultValue={40} /> };

export const Controlled: StoryObj<typeof meta> = {
  render: function Temperature() {
    const [value, setValue] = useState<readonly number[]>([0.3, 0.7]);
    return <div className="grid max-w-80 gap-2"><span>온도</span><output>{value.join(", ")}</output><RangeSlider min={0} max={1} step={0.1} value={value} onValueChange={setValue} thumbLabels={["최소 온도", "최대 온도"]} /></div>;
  },
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-6999", "Slider"]) };
MultipleThumbs.parameters = { ...MultipleThumbs.parameters, design: figmaDesign(["5851-16517", "여러 조절점"]) };
Vertical.parameters = { ...Vertical.parameters, design: figmaDesign(["5851-16526", "세로 배치"]) };
Disabled.parameters = { ...Disabled.parameters, design: figmaDesign(["5851-16550", "비활성"]) };
Controlled.parameters = { ...Controlled.parameters, design: figmaDesign(["5851-16538", "외부 상태로 제어"]) };
