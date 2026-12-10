import Image from "next/image";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProductDisplay } from "./product-display";
import { Button } from "./button";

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
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 363 }}>
        <Story />
      </div>
    ),
  ],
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
