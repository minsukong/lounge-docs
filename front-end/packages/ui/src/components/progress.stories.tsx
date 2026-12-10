import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Progress } from "./progress";

function Example({ value }: { value: number }) {
  return <div className="grid w-full max-w-96 gap-3">
    <div className="flex justify-between gap-2 text-sm font-medium"><span>Upload progress</span><span>{value}%</span></div>
    <div className="flex h-3 items-center"><Progress aria-label="업로드 진행률" value={value} max={100} /></div>
  </div>;
}
const meta = {
  title: "Components/P–R/Progress",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "진행 레이블과 값 아래에 완료된 비율을 표시합니다." } } },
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
