import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AppWindow, Code } from "lucide-react";
import { Tabs } from "./tabs";
import { figmaDesign } from "../dev/figma-design";

const items = [{ label: "Overview" }, { label: "Analytics" }, { label: "Reports" }];
const meta = {
  title: "Components/T/Tabs",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "실제 선택 위치를 따라가는 표시선과 연결된 탭 패널을 제공합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">탭과 콘텐츠 영역</h3><p className="text-sm text-muted-foreground">탭과 별도의 콘텐츠 단락 사이는 gap-7(28px)을 적용합니다.</p><Story /></section>], render: () => <Tabs label="대시보드" items={items} /> };
export const Filled: Story = { render: () => <Tabs label="대시보드" items={items} variant="default" /> };
export const Vertical: Story = { render: () => <Tabs label="계정 설정" items={[{ label: "계정" }, { label: "비밀번호" }, { label: "알림" }]} orientation="vertical" /> };
export const WithContent: Story = { render: () => <Tabs label="라운지 정보" items={[{label:"상세", content:"제1터미널 4층"}, {label:"이용 조건",content:"출발 당일 이용 가능"}, {label:"지난 예약",disabled:true}]} /> };

export const Disabled: Story = { render: () => <Tabs label="메뉴" items={[{ label: "홈" }, { label: "비활성", disabled: true }]} /> };
export const Icons: Story = { render: () => <Tabs label="보기" items={[{ label: "미리보기", icon: <AppWindow size={16} /> }, { label: "코드", icon: <Code size={16} /> }]} /> };

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5836-13256", "탭과 콘텐츠 영역"]) };
Vertical.parameters = { ...Vertical.parameters, design: figmaDesign(["5851-16936", "세로 배치"]) };
Disabled.parameters = { ...Disabled.parameters, design: figmaDesign(["5851-16943", "비활성"]) };
Icons.parameters = { ...Icons.parameters, design: figmaDesign(["5851-16949", "아이콘"]) };
