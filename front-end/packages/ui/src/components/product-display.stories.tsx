import Image from "next/image";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProductDisplay } from "./product-display";
import { Button } from "./button";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const photo = new URL("../dev/assets/lounge-product.jpg", import.meta.url).href;
const meta = {
  title: "Components/P–R/Product Display",
  component: ProductDisplay,
  tags: ["autodocs"],
  args: {
    name: "국내 공항 라운지 이용권",
    subtitle: "인천/김포/김해공항 라운지 이용",
    image: <Image unoptimized width={363} height={197} src={photo} alt="" />,
    price: 38000,
    originalPrice: 60000,
    discount: "37%",
  },
  // 컴포넌트는 폭을 꽉 채우고, 검수 폭은 Storybook 툴바 '콘텐츠 폭'으로 바꿉니다.,
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-5660", "Product Display · 컴포넌트 가이드"), contentWidth: 363 },
} satisfies Meta<typeof ProductDisplay>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">리스트형</h3><Story /></section>],};
export const Hero: Story = {
  args: { variant: "hero", originalPrice: undefined },
};
export const Grid: Story = {
  args: { variant: "grid", className: "max-w-[10.40625rem]" },
};
export const WithAction: Story = {
  args: { action: <Button>구매하기</Button> },
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-5738", "리스트형"]) };
Hero.parameters = { ...Hero.parameters, design: figmaDesign(["5851-14987", "유형 · 강조 카드"]) };
Grid.parameters = { ...Grid.parameters, design: figmaDesign(["5851-15000", "유형 · 기본 그리드"]) };
