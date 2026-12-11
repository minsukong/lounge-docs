import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Bubble } from "./bubble";
import { figmaFrame } from "../dev/figma-design";
const meta = {
  title: "Components/B/Bubble",
  component: Bubble,
  tags: ["autodocs"],
  args: { children: "패키지를 설치하는 중에\n빌드가 실패했어요." },
  // Figma에서는 Bubble이 Message 컴포넌트의 말풍선으로 들어 있어 Message 가이드에 연결합니다.
  parameters: { design: figmaFrame("5843-4875", "Message · 컴포넌트 가이드(말풍선)") },
} satisfies Meta<typeof Bubble>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Reply: Story = {
  args: { tone: "primary", children: "오류 로그를 보내 주실 수 있나요?" },
};
