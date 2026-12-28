import { useState } from "react";
import { QuantityStepper } from "./quantity-stepper";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/P–R/Quantity Stepper",
  tags: ["autodocs"],
  parameters: { design: figmaFrame("7996-55188", "Quantity Stepper · 사용 화면"), contentWidth: 335, docs: { description: { component: "수량을 하나씩 늘리고 줄입니다. 최소·최대에 닿으면 그쪽 버튼이 꺼집니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Example(props: { size?: "sm" | "default"; max?: number }) {
  const [value, setValue] = useState(1);
  return <QuantityStepper label="매수" value={value} onChange={setValue} {...props} />;
}
export const Default: Story = { name: "기본 40px", render: () => <Example />, parameters: { design: figmaDesign(["8427-12235", "기본 40px"]) } };
export const Small: Story = { name: "작은 크기 32px", render: () => <Example size="sm" /> };
export const Limited: Story = { name: "수량 제한", render: () => <Example max={1} />, parameters: { design: figmaDesign(["8427-12235", "수량 제한"]) } };
