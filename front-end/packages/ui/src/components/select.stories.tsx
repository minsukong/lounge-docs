import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Select } from "./select";
import { Switch } from "./switch";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

function Example(props: { defaultOpen?: boolean; disabled?: boolean; invalid?: boolean }) {
  const [align, setAlign] = useState(false);
  return <div className="grid w-full max-w-80 gap-5">
    <Switch label="Align Item" description="Toggle to align the item with the trigger." checked={align} onChange={setAlign} />
    <Select label="Fruit" options={["Apple","Banana","Blueberry","Grapes","Pineapple"]} defaultValue="Banana" alignItemWithTrigger={align} {...props} />
  </div>;
}
const meta = {
  title: "Components/S/Select",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-6555", "Select · 컴포넌트 가이드"), docs: { description: { component: "트리거와 목록의 선택 상태를 연결하고 현재 항목에 체크를 표시합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { tags: ["open-state"], render: () => <Example defaultOpen /> };
export const Opened: Story = { tags: ["open-state"], render: () => <Example defaultOpen /> };
export const Disabled: Story = { render: () => <Select label="과일 선택" placeholder="과일 선택" options={["Apple","바나나","블루베리"]} disabled /> };
export const Invalid: Story = { tags: ["open-state"], render: () => <div className="max-w-80"><span>과일</span><Select invalid defaultOpen defaultValue="바나나" label="과일 선택" placeholder="과일 선택" options={["Apple","바나나","블루베리"]} /><p className="text-sm text-destructive">과일을 선택해 주세요.</p></div> };

export const Groups: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <Select label="과일 선택" defaultOpen defaultValue="바나나" options={[{label:"과일",items:["Apple","바나나","블루베리"]},{label:"채소",items:["당근","브로콜리","시금치"]}]} />
  ),
};

export const Scrollable: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <div className="max-w-xs [&_[role=listbox]]:max-h-60"><Select defaultOpen label="시간대" defaultValue="동부 표준시" options={[{label:"북아메리카",items:["동부 표준시","중부 표준시","산악 표준시","태평양 표준시","알래스카 표준시"]},{label:"유럽 및 아프리카",items:["그리니치 표준시","중앙유럽 표준시","동유럽 표준시","서유럽 서머타임","중앙아프리카 표준시","모스크바 시간"]},{label:"아시아",items:["인도 표준시","중국 표준시","일본 표준시","한국 표준시"]}]} /></div>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-6579", "Field group"]) };
Disabled.parameters = { ...Disabled.parameters, design: figmaDesign(["5851-15936", "비활성"]) };
Invalid.parameters = { ...Invalid.parameters, design: figmaDesign(["5851-15946", "오류 상태"]) };
Groups.parameters = { ...Groups.parameters, design: figmaDesign(["5851-15924", "그룹 목록"]) };
Scrollable.parameters = { ...Scrollable.parameters, design: figmaDesign(["5851-15930", "스크롤 가능"]) };
