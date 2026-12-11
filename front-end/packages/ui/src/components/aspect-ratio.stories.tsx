import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AspectRatio } from "./aspect-ratio";
import { figmaDesign, figmaFrame } from "../dev/figma-design";
const meta = { title: "Components/A/Aspect Ratio", component: AspectRatio, tags: ["autodocs"], args: { ratio: 1, children: null }, decorators: [Story => <div style={{ width: "min(100%, 12rem)" }}><Story /></div>],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-635", "Aspect Ratio · 컴포넌트 가이드") },
} satisfies Meta<typeof AspectRatio>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Landscape: Story = { args: { ratio: 16 / 9 } };
export const Portrait: Story = { args: { ratio: 3 / 4 } };

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-659", "Aspect Radio"]) };
Portrait.parameters = { ...Portrait.parameters, design: figmaDesign(["5851-4120", "세로형"]) };
