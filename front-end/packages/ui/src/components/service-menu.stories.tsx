import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { userEvent, within } from "storybook/test";
import { ServiceMenu } from "./service-menu";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/S/Service Menu",
  component: ServiceMenu,
  tags: ["autodocs"],
  args: {
    items: [
      {
        label: "공항라운지",
        href: "#lounge",
        service: "lounge",
        badge: "인기",
      },
      { label: "공항다이닝", href: "#dining", service: "dining" },
      { label: "공항리무진", href: "#limousine", service: "limousine" },
      { label: "공항직통열차", href: "#train", service: "train" },
      { label: "더라운지eSIM", href: "#esim", service: "esim", badge: "New", badgeTone: "red" },
      { label: "패스트트랙", href: "#fast-track", service: "fast-track" },
      { label: "투어/티켓", href: "#tour", service: "tour" },
      { label: "호텔브런치", href: "#brunch", service: "brunch" },
      { label: "골프커피", href: "#golf-coffee", service: "golf-coffee" },
      { label: "공항커피", href: "#airport-coffee", service: "airport-coffee" },
      { label: "공항발렛", href: "#valet", service: "valet" },
      { label: "다락휴 호텔", href: "#hotel", service: "hotel" },
    ],
  },
  // 컴포넌트는 폭을 꽉 채우고, 검수 폭은 Storybook 툴바 '콘텐츠 폭'으로 바꿉니다.,
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-6653", "Service Menu · 컴포넌트 가이드"), contentWidth: 375 },
} satisfies Meta<typeof ServiceMenu>;
export default meta;
export const Default: StoryObj<typeof meta> = {};

export const Lounge: StoryObj<typeof meta> = {
  render: () => (
    <ServiceMenu items={meta.args.items.filter(item=>item.service==="lounge")} />
  ),
};

export const Dining: StoryObj<typeof meta> = {
  render: () => (
    <ServiceMenu items={meta.args.items.filter(item=>item.service==="dining")} />
  ),
};

export const Esim: StoryObj<typeof meta> = {
  render: () => (
    <ServiceMenu items={meta.args.items.filter(item=>item.service==="esim")} />
  ),
};

export const FirstPage: StoryObj<typeof meta> = {};

export const SecondPage: StoryObj<typeof meta> = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "서비스 2페이지" }));
  },
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Lounge.parameters = { ...Lounge.parameters, design: figmaDesign(["5843-6675", "공항라운지"]) };
Dining.parameters = { ...Dining.parameters, design: figmaDesign(["5843-6688", "공항다이닝"]) };
Esim.parameters = { ...Esim.parameters, design: figmaDesign(["5843-6696", "더라운지 eSIM"]) };
FirstPage.parameters = { ...FirstPage.parameters, design: figmaDesign(["5851-16001", "서비스 메뉴 · 1페이지"]) };
SecondPage.parameters = { ...SecondPage.parameters, design: figmaDesign(["5851-16142", "서비스 메뉴 · 2페이지"]) };
