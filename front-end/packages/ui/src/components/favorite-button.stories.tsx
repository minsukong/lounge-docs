import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { FavoriteButton } from "./favorite-button";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/F–G/Favorite Button",
  component: FavoriteButton,
  tags: ["autodocs"],
  args: { label: "전세계 라운지 이용권", onPressedChange: fn() },
  // 흰 하트라 사진 위에 올려 봅니다. 상품 사진 대신 어두운 바탕으로 검수합니다.
  decorators: [(Story) => <div className="inline-grid size-16 place-items-center rounded-md bg-foreground/40"><Story /></div>],
  parameters: {
    design: figmaFrame("6435-32895", "찜 버튼 · 메인 구성 요소 참고"),
    docs: { description: { component: "상품 사진 위에 올리는 찜 버튼입니다. 기본은 흰 선 하트, 누르면 빨간 채움 하트로 바뀝니다. 찜 저장은 사용하는 화면에서 onPressedChange로 연결합니다." } },
  },
} satisfies Meta<typeof FavoriteButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "기본" };
export const Selected: Story = { name: "선택", args: { defaultPressed: true } };

Default.parameters = { ...Default.parameters, design: figmaDesign(["6644-18115", "찜 버튼 · default"]) };
Selected.parameters = { ...Selected.parameters, design: figmaDesign(["6644-18117", "찜 버튼 · selected"]) };
