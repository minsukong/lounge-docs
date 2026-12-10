import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Bubble } from "./bubble";
const meta = {
  title: "Components/B/Bubble",
  component: Bubble,
  tags: ["autodocs"],
  args: { children: "패키지를 설치하는 중에\n빌드가 실패했어요." },
} satisfies Meta<typeof Bubble>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Reply: Story = {
  args: { tone: "primary", children: "오류 로그를 보내 주실 수 있나요?" },
};
