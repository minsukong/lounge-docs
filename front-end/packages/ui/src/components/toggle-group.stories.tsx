import { Bold, Italic, Underline } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LoungeIcon } from "./icon";
import { useState } from "react";
import { Toggle, ToggleChips, ToggleOptions } from "./toggle-group";
import { figmaDesign, figmaFrame } from "../dev/figma-design";


const meta = {
  title: "Components/T/Toggle & Toggle Group",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-7695", "Toggle & Toggle Group · 컴포넌트 가이드"), docs: { description: { component: "독립 토글 및 연결된 그룹에서 강조 상태와 단일·다중 선택을 확인합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const formatIcons = { 굵게: <Bold aria-hidden />, 기울임: <Italic aria-hidden />, 밑줄: <Underline aria-hidden /> };

export const Default: Story = { decorators: [Story => <section><h3 className="mb-3 font-bold">단일 토글</h3><Story /></section>], render: () => <div className="flex items-center gap-2"><Toggle><LoungeIcon name="italic" aria-hidden />Italic</Toggle><Toggle><LoungeIcon name="bold" aria-hidden />Bold</Toggle></div> };
export const Grouped: Story = { decorators: [Story => <section><h3 className="mb-3 font-bold">옵션 묶음</h3><Story /></section>], render: () => <ToggleOptions label="옵션 묶음" options={["All","Missed"]} /> };
export const Multiple: Story = { render: () => <ToggleOptions multiple label="스타일" options={["굵게","기울임","밑줄"]} /> };
export const Vertical: Story = { render: () => <ToggleOptions orientation="vertical" multiple label="서식" options={["굵게","기울임","밑줄"]} icons={formatIcons} /> };
export const Sizes: Story = { render: () => <div className="flex items-center gap-2"><Toggle size="sm">작은 크기</Toggle><Toggle>기본</Toggle><Toggle size="lg">큰 크기</Toggle></div> };

export const WithText: StoryObj<typeof meta> = {
  render: () => (
    <Toggle><LoungeIcon name="italic" />기울임꼴</Toggle>
  ),
};

export const Disabled: StoryObj<typeof meta> = {
  render: () => (
    <Toggle disabled>비활성</Toggle>
  ),
};

export const DisabledBookmark: StoryObj<typeof meta> = {
  render: () => (
    <Toggle disabled defaultPressed>북마크<LoungeIcon name="bookmark" /></Toggle>
  ),
};

export const GroupSizes: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid gap-3">{(["sm","default","lg"] as const).map(size=><ToggleOptions key={size} size={size} label="위치" options={["위쪽","아래쪽","왼쪽","오른쪽"]} />)}</div>
  ),
};

export const Spacing: StoryObj<typeof meta> = {
  render: () => (
    <div className="[&_[role=group]]:gap-2"><ToggleOptions label="위치" options={["위쪽","아래쪽","왼쪽","오른쪽"]} /></div>
  ),
};

export const DisabledStyles: StoryObj<typeof meta> = {
  render: () => (
    <ToggleOptions disabled multiple label="서식" options={["굵게","기울임","밑줄"]} icons={formatIcons} />
  ),
};

export const DisabledLayout: StoryObj<typeof meta> = {
  render: () => (
    <ToggleOptions disabled label="보기" options={["카드","그리드","목록"]} />
  ),
};

// 제휴카드·마이페이지·판매채널 화면에서 쓰는 형태
export const Chips: Story = { name: "떨어진 선택지", render: function Chips() { const [value, setValue] = useState(["카카오톡"]); return <ToggleChips label="받는 방법" value={value} onChange={setValue} options={["카카오톡", "휴대폰", "이메일"]} />; }, parameters: { design: figmaDesign(["8427-13326", "떨어진 선택지"]) } };

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-7717", "단일 토글"]) };
Grouped.parameters = { ...Grouped.parameters, design: figmaDesign(["5843-7723", "옵션 묶음"]) };
Vertical.parameters = { ...Vertical.parameters, design: figmaDesign(["5851-17236", "세로 배치"]) };
Sizes.parameters = { ...Sizes.parameters, design: figmaDesign(["5851-17192", "크기 · 1"]) };
WithText.parameters = { ...WithText.parameters, design: figmaDesign(["5851-17183", "텍스트 포함"]) };
Disabled.parameters = { ...Disabled.parameters, design: figmaDesign(["5851-17199", "비활성 · 1"]) };
DisabledBookmark.parameters = { ...DisabledBookmark.parameters, design: figmaDesign(["5851-17205", "오른쪽 아이콘이 있는 토글"]) };
GroupSizes.parameters = { ...GroupSizes.parameters, design: figmaDesign(["5851-17214", "크기 · 2"]) };
Spacing.parameters = { ...Spacing.parameters, design: figmaDesign(["5851-17228", "간격"]) };
DisabledStyles.parameters = { ...DisabledStyles.parameters, design: figmaDesign(["5851-17243", "비활성 · 3"]) };
DisabledLayout.parameters = { ...DisabledLayout.parameters, design: figmaDesign(["5851-17250", "선택 전 옵션 3개"]) };
