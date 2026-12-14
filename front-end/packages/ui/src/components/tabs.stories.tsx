import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { AppWindow, Code } from "lucide-react";
import { Tabs } from "./tabs";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const items = [{ label: "Overview" }, { label: "Analytics" }, { label: "Reports" }];
const meta = {
  title: "Components/T/Tabs",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5836-13086", "Tabs · 컴포넌트 가이드"), docs: { description: { component: "실제 선택 위치를 따라가는 표시선과 연결된 탭 패널을 제공합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">탭과 콘텐츠 영역</h3><p className="text-sm text-muted-foreground">탭과 별도의 콘텐츠 단락 사이는 gap-7(28px)을 적용합니다.</p><Story /></section>], render: () => <Tabs label="대시보드" items={items} /> };
export const Filled: Story = { render: () => <Tabs label="대시보드" items={items} variant="default" /> };
export const Vertical: Story = { render: () => <Tabs label="계정 설정" items={[{ label: "계정" }, { label: "비밀번호" }, { label: "알림" }]} orientation="vertical" /> };
export const WithContent: Story = { render: () => <Tabs label="라운지 정보" items={[{label:"상세", content:"제1터미널 4층"}, {label:"이용 조건",content:"출발 당일 이용 가능"}, {label:"지난 예약",disabled:true}]} /> };

export const FillControlled: Story = {
  name: "폭 채움 · 제어형",
  render: function Render() {
    const [value, setValue] = useState("domestic");
    return <Tabs label="로그인 유형" fill value={value} onValueChange={setValue} items={[{ label: "내국인", value: "domestic", content: "내국인 로그인" }, { label: "외국인", value: "foreign", content: "외국인 로그인" }]} />;
  },
};

export const Disabled: Story = { render: () => <Tabs label="메뉴" items={[{ label: "홈" }, { label: "비활성", disabled: true }]} /> };
export const Icons: Story = { render: () => <Tabs label="보기" items={[{ label: "미리보기", icon: <AppWindow size={16} /> }, { label: "코드", icon: <Code size={16} /> }]} /> };

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5836-13256", "탭과 콘텐츠 영역"]) };
Vertical.parameters = { ...Vertical.parameters, design: figmaDesign(["5851-16936", "세로 배치"]) };
Disabled.parameters = { ...Disabled.parameters, design: figmaDesign(["5851-16943", "비활성"]) };
Icons.parameters = { ...Icons.parameters, design: figmaDesign(["5851-16949", "아이콘"]) };
FillControlled.parameters = { ...FillControlled.parameters, contentWidth: 335, design: figmaDesign(["5032-212", "로그인-내국인 (탭 사용 예)"]) };
