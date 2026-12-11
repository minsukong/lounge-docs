import { ArrowUp, Info } from "lucide-react";
import { Badge } from "./badge";
import { Empty, EmptyHeader } from "./empty";
import { InputGroup, InputGroupAddon } from "./input-group";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Spinner } from "./spinner";
import { Button } from "./button";
import { figmaDesign, figmaFrame } from "../dev/figma-design";


const meta = {
  title: "Components/S/Spinner",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-7065", "Spinner · 컴포넌트 가이드"), docs: { description: { component: "진행량을 모르는 작업에 작은 회전 아이콘과 접근 가능한 상태 설명을 제공합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <Spinner size="xs" /> };
export const Sizes: Story = { render: () => <div className="flex items-center gap-3">{(["xs","sm","default","lg"] as const).map(size => <Spinner key={size} size={size} />)}</div> };
export const InButton: Story = { render: () => <div className="flex gap-2"><Button disabled size="sm"><Spinner size="sm" />불러오는 중</Button><Button disabled size="sm" variant="secondary"><Spinner size="sm" />잠시 기다려 주세요.</Button><Button disabled size="sm" variant="outline">처리 중<Spinner size="sm" /></Button></div> };

export const WithBadge: StoryObj<typeof meta> = {
  render: () => (
    <div className="flex gap-2">{["동기화 중","업데이트 중","처리 중"].map(label => <Badge key={label} variant="secondary"><Spinner size="xs" />{label}</Badge>)}</div>
  ),
};

export const InputLoading: StoryObj<typeof meta> = {
  render: () => (
    <InputGroup className="max-w-sm"><Spinner size="sm" /><input aria-label="메시지 보내기" placeholder="메시지 보내기" /><Info aria-hidden className="text-muted-foreground" /></InputGroup>
  ),
};

export const InputValidation: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid max-w-sm gap-3"><InputGroup multiline><textarea aria-label="메시지 보내기" placeholder="메시지 보내기" rows={2} /><InputGroupAddon align="block-end"><Spinner size="sm" /><span>입력값 확인 중</span><Button size="icon-xs" className="ms-auto rounded-full" aria-label="보내기" disabled><ArrowUp /></Button></InputGroupAddon></InputGroup></div>
  ),
};

export const EmptyState: StoryObj<typeof meta> = {
  render: () => (
    <Empty><EmptyHeader title="요청 처리 중" icon={<Spinner />}>요청을 처리하고 있습니다. 페이지를 새로고침하지 마세요.</EmptyHeader><Button variant="secondary">취소</Button></Empty>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-7134", "Spinner"]) };
Sizes.parameters = { ...Sizes.parameters, design: figmaDesign(["5851-16688", "크기"]) };
InButton.parameters = { ...InButton.parameters, design: figmaDesign(["5851-16696", "버튼"]) };
WithBadge.parameters = { ...WithBadge.parameters, design: figmaDesign(["5851-16703", "배지"]) };
InputLoading.parameters = { ...InputLoading.parameters, design: figmaDesign(["5851-16710", "입력 그룹 · 1"]) };
InputValidation.parameters = { ...InputValidation.parameters, design: figmaDesign(["5851-16730", "입력 그룹 · 2"]) };
EmptyState.parameters = { ...EmptyState.parameters, design: figmaDesign(["5851-16736", "빈 상태"]) };
