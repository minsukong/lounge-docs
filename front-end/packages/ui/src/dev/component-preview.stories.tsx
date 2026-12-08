import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ComponentPreview } from "./component-preview";

const meta = {
  title: "Foundations/Preview",
  component: ComponentPreview,
  decorators: [(Story) => <main className="px-5 sm:px-8"><Story /></main>],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ComponentPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Lounge: Story = { name: "공통 UI 검수" };
export const Mobile: Story = { name: "모바일 390", globals: { viewport: { value: "mobile", isRotated: false } } };
