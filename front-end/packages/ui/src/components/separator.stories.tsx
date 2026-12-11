import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Separator } from "./separator";
import { figmaDesign, figmaFrame } from "../dev/figma-design";


const meta = {
  title: "Components/S/Separator",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-6604", "Separator · 컴포넌트 가이드"), docs: { description: { component: "그룹 경계에 1px의 세로 또는 가로 구분선을 표시합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => (
  <div className="flex items-center gap-4 text-sm leading-normal"><span>Blog</span><Separator orientation="vertical" /><span>Docs</span><Separator orientation="vertical" /><span>Source</span></div>
)};
export const Horizontal: Story = { render: () => <div className="grid max-w-96 gap-2 text-sm"><span>이용 정보</span><Separator /><span>이용 조건</span></div> };

export const Menu: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid max-w-sm gap-2">{[["설정","환경 설정 관리"],["계정","프로필 및 보안"],["도움말","지원 및 문서"]].map(([name,desc],index) => <div key={name}>{index > 0 && <Separator />}<strong>{name}</strong><p>{desc}</p></div>)}</div>
  ),
};

export const List: StoryObj<typeof meta> = {
  render: () => (
    <dl className="grid max-w-sm gap-2">{[1,2,3].map(i => <div key={i}>{i > 1 && <Separator />}<div className="flex justify-between"><dt>항목 {i}</dt><dd>값 {i}</dd></div></div>)}</dl>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-6628", "Seperator"]) };
Menu.parameters = { ...Menu.parameters, design: figmaDesign(["5851-15957", "메뉴"]) };
List.parameters = { ...List.parameters, design: figmaDesign(["5851-15978", "목록"]) };
