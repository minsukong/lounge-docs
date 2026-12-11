import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Skeleton } from "./skeleton";
import { figmaDesign, figmaFrame } from "../dev/figma-design";


const meta = {
  title: "Components/S/Skeleton",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-6902", "Skeleton · 컴포넌트 가이드"), docs: { description: { component: "로딩 중에 아바타·텍스트·카드의 실제 배치를 유지합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => (
  <div aria-busy="true" aria-label="프로필 불러오는 중" className="flex items-center gap-4">
    <Skeleton shape="avatar" /><div className="grid gap-2"><Skeleton shape="text" className="w-[9.375rem]" /><Skeleton shape="text" className="w-[6.25rem]" /></div>
  </div>
)};
export const Card: Story = { render: () => <div className="grid w-full max-w-[18.125rem] gap-2" aria-busy="true" aria-label="카드 불러오는 중"><Skeleton shape="card"/><Skeleton shape="text"/><Skeleton shape="text" className="w-2/3"/></div> };

export const Text: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid w-80 max-w-full gap-2"><Skeleton shape="text" /><Skeleton shape="text" /><Skeleton shape="text" className="w-2/3" /></div>
  ),
};

export const Form: StoryObj<typeof meta> = {
  render: () => (
    <div aria-busy="true" className="grid w-80 max-w-full gap-3">{[0,1].map(index => <div className="grid gap-2" key={index}><Skeleton shape="text" className="w-20" /><Skeleton className="h-10 w-full" /></div>)}<Skeleton className="h-10 w-24" /></div>
  ),
};

export const Table: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid w-96 max-w-full gap-3">{[0,1,2,3].map(index => <div key={index} className="grid grid-cols-3 gap-3"><Skeleton shape="text" /><Skeleton shape="text" /><Skeleton shape="text" /></div>)}</div>
  ),
};

export const TableRow: StoryObj<typeof meta> = {
  render: () => (
    <div className="flex h-10 w-[306px] max-w-full items-center gap-3"><Skeleton shape="avatar" className="size-8" /><Skeleton shape="text" className="flex-1" /><Skeleton shape="text" className="w-16" /></div>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-6954", "Skeleton"]) };
Card.parameters = { ...Card.parameters, design: figmaDesign(["5851-16455", "카드"]) };
Text.parameters = { ...Text.parameters, design: figmaDesign(["5851-16464", "텍스트"]) };
Form.parameters = { ...Form.parameters, design: figmaDesign(["5851-16471", "폼"]) };
Table.parameters = { ...Table.parameters, design: figmaDesign(["5851-16482", "표 · 1"]) };
TableRow.parameters = { ...TableRow.parameters, design: figmaDesign(["5851-16506", "표 · 2"]) };
