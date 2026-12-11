import Image from "next/image";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { LoungeIcon } from "./icon";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ThumbnailCard,
} from "./card";
import { Button } from "./button";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const samples = [
  {
    name: "전세계 라운지 이용권",
    price: "35,000원부터",
    photo: new URL("../dev/assets/world-lounge.jpg", import.meta.url).href,
  },
  {
    name: "마티나 골드 이용권",
    price: "45,000원",
    original: "77,000원",
    discount: "42%",
    photo: new URL("../dev/assets/matina.jpg", import.meta.url).href,
  },
  {
    name: "공항 직통열차 예매권",
    price: "12,000원",
    original: "13,000원",
    discount: "8%",
    photo: new URL("../dev/assets/express-train.jpg", import.meta.url).href,
  },
  {
    name: "더라운지 eSIM",
    price: "4,600원부터",
    description: "최대 37% 할인",
    photo: new URL("../dev/assets/esim.jpg", import.meta.url).href,
  },
  {
    name: "국내라운지 이용권",
    original: "89,000원",
    discount: "42%",
    price: "35,000원",
    photo: new URL("../dev/assets/lounge.jpg", import.meta.url).href,
  },
];
function Sample({ item }: { item: (typeof samples)[number] }) {
  const [liked, setLiked] = useState(false);
  return (
    <ThumbnailCard
      title={item.name}
      price={item.price}
      description={item.description}
      discount={item.discount}
      originalPrice={item.original}
      image={<Image unoptimized width={162} height={162} alt="" src={item.photo} />}
      favorite={
        <button
          type="button"
          aria-label={item.name + " 찜"}
          aria-pressed={liked}
          onClick={() => setLiked(!liked)}
        >
          <LoungeIcon name="heart"
            size={24}
            fill={liked ? "currentColor" : "none"}
            className="text-white drop-shadow"
          />
        </button>
      }
      actions={
        item.description ? (
          <Button size="xs">구매 / 충전하기</Button>
        ) : (
          <>
            <Button size="xs" variant="secondary">
              사용처
            </Button>
            <Button size="xs">구매하기</Button>
          </>
        )
      }
    />
  );
}
const meta = {
  id: "components-card",
  title: "Components/C/Card",
  component: Card,
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-1720", "Card · 컴포넌트 가이드") },
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">썸네일 카드 유형</h3><p className="text-sm text-muted-foreground">Thumbnail Card</p><p className="text-sm text-muted-foreground">A product card with a thumbnail, pricing and purchase actions.</p><Story /></section>],
  render: () => (
    <div className="flex flex-wrap gap-6">
      {samples.map((item) => (
        <div key={item.name} className="w-[10.09375rem] max-w-full">
          <Sample item={item} />
        </div>
      ))}
    </div>
  ),
};
export const Basic: Story = {
  render: () => (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>안내 카드</CardTitle>
        <CardDescription>라운지 이용 안내</CardDescription>
      </CardHeader>
      <CardContent>입장할 때 이용권을 제시해 주세요.</CardContent>
    </Card>
  ),
};

export const Horizontal: Story = {
  name: "가로형",
  parameters: { docs: { description: { story: "Figma Card Layout=Horizontal입니다. 콘텐츠를 한 줄로 배치합니다." } } },
  render: () => (
    <div className="grid max-w-md gap-3">
      <Card orientation="horizontal">
        <CardHeader className="flex-1 px-0">
          <CardTitle>전세계 라운지 이용권</CardTitle>
          <CardDescription>1,300여 개 공항 라운지에서 사용할 수 있습니다.</CardDescription>
        </CardHeader>
        <Button size="sm" variant="secondary">사용처</Button>
      </Card>
      <Card orientation="horizontal" size="sm">
        <CardHeader className="flex-1 px-0">
          <CardTitle>작은 가로형 카드</CardTitle>
          <CardDescription>촘촘한 목록에 씁니다.</CardDescription>
        </CardHeader>
      </Card>
    </div>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-1742", "썸네일 카드 유형"]) };
