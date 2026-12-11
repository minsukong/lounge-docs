import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Carousel } from "./carousel";
import { figmaDesign, figmaFrame } from "../dev/figma-design";
const meta = {
  title: "Components/C/Carousel",
  component: Carousel,
  tags: ["autodocs"],
  args: { slides: [1, 2, 3, 4, 5] },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 510 }}>
        <Story />
      </div>
    ),
  ],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-1768", "Carousel · 컴포넌트 가이드") },
} satisfies Meta<typeof Carousel>;
export default meta;
export const Default: StoryObj<typeof meta> = {};

export const Spacing: StoryObj<typeof meta> = {
  render: () => (
    <Carousel spacing="tight" slides={[1,2,3,4,5]} />
  ),
};

export const Orientation: StoryObj<typeof meta> = {
  render: () => (
    <Carousel orientation="vertical" slides={[1,2,3,4,5]} />
  ),
};

export const Api: StoryObj<typeof meta> = {
  render: () => (
    <Carousel showPosition slides={[1,2,3,4,5]} />
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-1792", "Carousel"]) };
Spacing.parameters = { ...Spacing.parameters, design: figmaDesign(["5851-6293", "간격"]) };
Orientation.parameters = { ...Orientation.parameters, design: figmaDesign(["5851-6310", "방향"]) };
Api.parameters = { ...Api.parameters, design: figmaDesign(["5851-6324", "API"]) };
