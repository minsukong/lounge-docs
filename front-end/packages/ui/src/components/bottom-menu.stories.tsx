import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { BottomMenu } from "./bottom-menu";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/B/Bottom Menu",
  component: BottomMenu,
  tags: ["autodocs"],
  args: {
    items: [
      { label: "홈", href: "#home", kind: "home" },
      { label: "사용처 탐색", href: "#locations", kind: "locations" },
      { label: "이용권 구매", href: "#ticket", kind: "ticket" },
      { label: "마이", href: "#account", kind: "account" },
      { label: "전체 메뉴", href: "#more", kind: "more" },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 375 }}>
        <Story />
      </div>
    ),
  ],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-1145", "Bottom Menu · 컴포넌트 가이드") },
} satisfies Meta<typeof BottomMenu>;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: function Example({ items }) {
    const [current, setCurrent] = useState("#home");
    return (
      <div
        onClick={(event) => {
          const anchor = (event.target as Element).closest("a");
          if (anchor) {
            event.preventDefault();
            setCurrent(anchor.hash);
          }
        }}
      >
        <BottomMenu
          items={items.map((item) => ({
            ...item,
            current: item.href === current,
          }))}
        />
      </div>
    );
  },
};

/** 메뉴를 누른 위치에서 원이 퍼졌다가 사라집니다(Figma: 메뉴 탭 했을 때, Ripple Effect). 직접 눌러 확인합니다. */
export const Ripple: StoryObj<typeof meta> = { ...Default, name: "탭 Ripple" };

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-1169", "Bottom Menu"], ["5851-4754", "하단 메뉴 · 적용 예시"]) };
Ripple.parameters = { ...Ripple.parameters, design: figmaDesign(["6467-33918", "메뉴 탭 Ripple Effect"]) };
