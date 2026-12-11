import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Indicator } from "./indicator";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/H–I/Indicator",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-4018", "Indicator · 컴포넌트 가이드"), docs: { description: { component: "캐러셀의 현재 위치나 전체 항목 수를 보여줍니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Playback({ initial }: { initial: boolean }) {
  const [playing, setPlaying] = useState(initial);
  return <Indicator current={1} total={10} playing={playing} onTogglePlayback={() => setPlaying(!playing)} />;
}
export const Default: Story = { render: () => <div className="flex flex-wrap items-center gap-8 py-6">
  <Indicator current={1} total={2} dots /><Indicator current={2} total={2} dots /><Playback initial /><Playback initial={false} />
</div> };

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-4099", "Indicator · Examples"]) };
