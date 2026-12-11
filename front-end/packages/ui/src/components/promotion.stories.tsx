import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./button";
import { Promotion, PromotionWheel } from "./promotion";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/P–R/Promotion",
  component: Promotion,
  tags: ["autodocs"],
  // 컴포넌트는 폭을 꽉 채우고, 검수 폭은 Storybook 툴바 '콘텐츠 폭'으로 바꿉니다.,
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-5814", "Promotion · 컴포넌트 가이드"), contentWidth: 335 },
  args: {
    heading: "하나카드 온라인 공항 플랫폼 프로모션",
    description: "2026.08.03 ~ 2026.12.31",
  },
} satisfies Meta<typeof Promotion>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">이벤트 안내</h3><Story /></section>],};
export const Product: Story = {
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">상품 안내</h3><Story /></section>],
  args: {
    variant: "product",
    heading: "전세계 라운지 이용권",
    description: "전세계 1,300여개 제휴 공항라운지를 확인해보세요!",
    media: <div className="h-[11.25rem] rounded-md bg-secondary" />,
    children: (
      <>
        <del className="text-sm text-muted-foreground">68,000원</del>
        <p className="flex justify-between font-bold">
          <span className="text-primary">38%</span>42,000원
        </p>
      </>
    ),
    actions: <Button>구매하기</Button>,
    note: "{상품 고지정보}",
  },
};
export const Benefit: Story = {
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">제공 혜택</h3><Story /></section>],
  args: {
    variant: "benefit",
    heading: "{메인 문구}",
    description: "{서브 문구}",
    media: <div className="h-[11.25rem] rounded-md bg-secondary" />,
    actions: <Button size="lg">무료 1GB 받기</Button>,
    note: "*데이터는 1GB 단위로 구매/충전 가능",
  },
};
export const Support: Story = {
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">고객지원 안내</h3><Story /></section>],
  args: {
    variant: "support",
    heading: "더라운지 고객센터",
    description: (
      <>
        운영 시간 9:00 ~ 17:30
        <br />
        (점심시간 12:00~13:00, 주말/공휴일 휴무)
      </>
    ),
    actions: (
      <>
        <Button variant="outline" size="sm">
          1:1 문의
        </Button>
        <Button variant="outline" size="sm">
          카카오 문의
        </Button>
      </>
    ),
  },
};
export const Roulette: Story = {
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">룰렛 이벤트</h3><Story /></section>],
  render: () => (
    <PromotionWheel
      labels={["1칸 명", "2칸 명", "꽝", "4칸 명", "5칸 명", "6칸 명"]}
    />
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-5835", "이벤트 안내"]) };
Product.parameters = { ...Product.parameters, design: figmaDesign(["5843-5843", "상품 안내"]) };
Benefit.parameters = { ...Benefit.parameters, design: figmaDesign(["5843-5882", "제공 혜택"]) };
Support.parameters = { ...Support.parameters, design: figmaDesign(["5843-5862", "고객지원 안내"]) };
Roulette.parameters = { ...Roulette.parameters, design: figmaDesign(["5843-5896", "룰렛 이벤트"]) };
