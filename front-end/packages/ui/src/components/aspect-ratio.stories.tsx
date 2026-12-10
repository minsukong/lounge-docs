import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AspectRatio } from "./aspect-ratio";
const meta = { title: "Components/A/Aspect Ratio", component: AspectRatio, tags: ["autodocs"], args: { ratio: 1, children: null }, decorators: [Story => <div style={{ width: "min(100%, 12rem)" }}><Story /></div>] } satisfies Meta<typeof AspectRatio>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Landscape: Story = { args: { ratio: 16 / 9 } };
export const Portrait: Story = { args: { ratio: 3 / 4 } };
