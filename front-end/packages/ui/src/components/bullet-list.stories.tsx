import { BulletList } from "./bullet-list";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/B/Bullet List",
  tags: ["autodocs"],
  parameters: { design: figmaFrame("7996-54594", "Bullet List · 사용 화면"), contentWidth: 335, docs: { description: { component: "안내·유의사항을 글머리표로 보여 줍니다. dot은 일반 안내, dash는 하위 설명입니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const items = ["인천, 김포, 김해공항에 위치한 국제선 제휴 라운지만 이용 가능합니다.", "라운지 이용시간은 각 라운지의 규정에 따릅니다."];
export const Default: Story = { name: "점", render: () => <BulletList items={items} /> };
export const Dash: Story = { name: "짧은 줄", render: () => <BulletList marker="dash" items={items} /> };
