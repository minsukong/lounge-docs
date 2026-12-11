import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { InfoMenu } from "./info-menu";
import { figmaDesign, figmaFrame } from "../dev/figma-design";
const meta = {
  title: "Components/H–I/Info Menu",
  component: InfoMenu,
  tags: ["autodocs"],
  args: {
    items: [
      { label: "공지사항", href: "#notice", kind: "notice" },
      { label: "제휴문의", href: "#partner", kind: "partner" },
      { label: "고객센터", href: "#support", kind: "support" },
      { label: "이용안내", href: "#guide", kind: "guide" },
    ],
  },
  // 컴포넌트는 폭을 꽉 채우고, 검수 폭은 Storybook 툴바 '콘텐츠 폭'으로 바꿉니다.,
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-4120", "Info Menu · 컴포넌트 가이드"), contentWidth: 335 },
} satisfies Meta<typeof InfoMenu>;
export default meta;
export const Default: StoryObj<typeof meta> = {};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-4144", "Info Menu"], ["5851-11935", "정보 메뉴 · 적용 예시"]) };
