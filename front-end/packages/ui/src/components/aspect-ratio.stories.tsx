import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AspectRatio } from "./aspect-ratio";
import { figmaDesign } from "../dev/figma-design";
const meta = { title: "Components/A/Aspect Ratio", component: AspectRatio, tags: ["autodocs"], args: { ratio: 1, children: null }, decorators: [Story => <div style={{ width: "min(100%, 12rem)" }}><Story /></div>] } satisfies Meta<typeof AspectRatio>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Landscape: Story = { args: { ratio: 16 / 9 } };
export const Portrait: Story = { args: { ratio: 3 / 4 } };

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-659", "Aspect Radio"]) };
Portrait.parameters = { ...Portrait.parameters, design: figmaDesign(["5851-4120", "세로형"]) };
