import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LoungeIcon } from "./icon";
import { ArrowUpRight, GitBranch } from "lucide-react";
import { Spinner } from "./spinner";
import { ButtonGroup } from "./button-group";
import { Button } from "./button";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const variants = [
  ["default", "기본"],
  ["secondary", "보조"],
  ["outline", "테두리"],
  ["ghost", "배경 없음"],
  ["destructive", "삭제"],
  ["link", "링크"],
] as const;
const sizes = ["xs", "sm", "default", "lg"] as const;
const iconSizes = ["icon-xs", "icon-sm", "icon", "icon-lg"] as const;
const sizeLabels = { xs: "가장 작게", sm: "작은 크기", default: "기본", lg: "큰 크기", "icon-xs": "아주 작은", "icon-sm": "작은", icon: "기본", "icon-lg": "큰" };
const meta = { id: "components-button", title: "Components/B/Button", component: Button, tags: ["autodocs"], args: { children: "확인" },
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5836-12617", "Button · 컴포넌트 가이드") },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">Dialog 하단 버튼</h3><Story /><p className="text-sm text-muted-foreground">취소(Secondary)를 왼쪽에, 확인(Primary)을 오른쪽에 둡니다.</p></section>], render: () => <div className="flex gap-2"><Button variant="secondary">취소</Button><Button>확인</Button></div> };
export const Outline: Story = { parameters: { docs: { description: { story: "Figma의 Variant=Secondary(브랜드 색 테두리)입니다. 코드에서는 variant=\"secondary\"를 씁니다." } } }, args: { variant: "secondary", children: "테두리형" } };
export const Compact: Story = { name: "소형 동작 버튼", args: { size: "compact", children: "켜기" } };
export const Disabled: Story = { args: { disabled: true, children: "처리 중" } };
export const Variants: Story = {
  render: () => <div className="flex flex-wrap gap-3">{variants.map(([variant, label]) => <Button key={variant} variant={variant}>{label}</Button>)}</div>,
};
export const Sizes: Story = {
  render: () => <div className="flex flex-wrap items-center gap-3">{sizes.map((size,index) => <div key={size} className="flex items-center gap-1"><Button variant="secondary" size={size}>{sizeLabels[size]}</Button><Button variant="secondary" size={iconSizes[index]} aria-label={sizeLabels[size]+" 바로가기"}><ArrowUpRight /></Button></div>)}</div>,
};
export const IconSizes: Story = {
  render: () => <div className="flex items-center gap-3">{iconSizes.map((size) => <Button key={size} size={size} aria-label={`${sizeLabels[size]} 추가 버튼`}><LoungeIcon name="plus" aria-hidden="true" /></Button>)}</div>,
};

export const Primary: Story = { parameters: { docs: { description: { story: "Figma의 Variant=Primary입니다. 코드에서는 variant=\"default\"를 씁니다." } } }, args: { children: "버튼" } };
export const Secondary: Story = { parameters: { docs: { description: { story: "Figma의 Variant=Third(회색 테두리)입니다. 코드에서는 variant=\"outline\"을 씁니다." } } }, args: { variant: "outline", children: "보조" } };
export const Ghost: Story = { args: { variant: "ghost", children: "고스트 버튼" } };
export const Destructive: Story = { args: { variant: "destructive", children: "위험 동작" } };
export const Link: Story = { args: { variant: "link", children: "링크" } };
export const WithIcon: Story = { render: () => <Button variant="secondary"><GitBranch />새 브랜치</Button> };
export const Rounded: Story = { render: () => <Button size="icon" variant="secondary" aria-label="위로"><LoungeIcon name="arrow-up" /></Button> };
export const WithSpinner: Story = { render: () => <div className="flex gap-2"><Button variant="secondary" disabled>생성 중</Button><Button variant="outline" disabled>다운로드 중<Spinner size="sm" /></Button></div> };
export const Group: Story = { render: () => <div className="flex items-center gap-2">
    <Button size="icon" variant="secondary" aria-label="이전"><LoungeIcon name="arrow-left" /></Button>
    <ButtonGroup><Button variant="secondary">보관</Button><Button variant="secondary">신고</Button></ButtonGroup>
    <ButtonGroup><Button variant="secondary">나중에 알림</Button><Button size="icon" variant="secondary" aria-label="더보기"><LoungeIcon name="ellipsis" /></Button></ButtonGroup>
  </div> };
export const AsChild: Story = { render: () => <Button render={<a href="#login" />} nativeButton={false}>로그인</Button> };

export const Icon: Story = { render: () => <Button size="icon" variant="secondary" aria-label="추가"><LoungeIcon name="circle-fading-plus" /></Button> };

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5836-12812", "Dialog 하단 버튼"]) };
Outline.parameters = { ...Outline.parameters, design: figmaDesign(["5851-5143", "테두리형"]) };
Sizes.parameters = { ...Sizes.parameters, design: figmaDesign(["5851-5119", "크기"]) };
Icon.parameters = { ...Icon.parameters, design: figmaDesign(["5851-5188", "아이콘"]) };
Primary.parameters = { ...Primary.parameters, design: figmaDesign(["5851-5134", "기본"]) };
Secondary.parameters = { ...Secondary.parameters, design: figmaDesign(["5851-5152", "보조"]) };
Ghost.parameters = { ...Ghost.parameters, design: figmaDesign(["5851-5161", "고스트 버튼"]) };
Destructive.parameters = { ...Destructive.parameters, design: figmaDesign(["5851-5170", "위험 동작"]) };
Link.parameters = { ...Link.parameters, design: figmaDesign(["5851-5179", "링크"]) };
WithIcon.parameters = { ...WithIcon.parameters, design: figmaDesign(["5851-5194", "아이콘 포함"]) };
Rounded.parameters = { ...Rounded.parameters, design: figmaDesign(["5851-5209", "둥근 모서리"]) };
WithSpinner.parameters = { ...WithSpinner.parameters, design: figmaDesign(["5851-5215", "스피너"]) };
Group.parameters = { ...Group.parameters, design: figmaDesign(["5851-5221", "버튼 그룹"]) };
AsChild.parameters = { ...AsChild.parameters, design: figmaDesign(["5851-5232", "자식 요소에 스타일 적용"]) };
