import { useState } from "react";
import { ClipboardPaste, Copy, Pencil, Scissors, Share, Trash } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { ContextMenu } from "./context-menu";
import { figmaDesign, figmaFrame } from "../dev/figma-design";
const meta = { title: "Components/C/Context Menu", component: ContextMenu, tags: ["autodocs"], args: { label: "오른쪽 클릭 또는 Shift + F10", actions: [{ label: "Back", run: fn() }, { label: "Forward", run: fn(), disabled: true }, { label: "Reload", run: fn() }] },
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-2347", "Context Menu · 컴포넌트 가이드") },
} satisfies Meta<typeof ContextMenu>;
export default meta;
export const Default: StoryObj<typeof meta> = {};

export const Submenu: StoryObj<typeof meta> = {
  render: () => (
    <ContextMenu label="오른쪽 클릭 또는 Shift + F10" actions={[{label:"복사",shortcut:"⌘C"},{label:"잘라내기",shortcut:"⌘X"},{label:"도구 더 보기",children:[{label:"개발자 도구"}]}]} />
  ),
};

export const Shortcuts: StoryObj<typeof meta> = {
  render: () => (
    <ContextMenu label="오른쪽 클릭 또는 Shift + F10" actions={[{label:"뒤로",shortcut:"⌘["},{label:"앞으로",shortcut:"⌘]",disabled:true},{label:"다시 불러오기",shortcut:"⌘R"},{label:"저장",shortcut:"⌘S",separatorBefore:true},{label:"다른 이름으로 저장…",shortcut:"⇧⌘S"}]} />
  ),
};

export const Groups: StoryObj<typeof meta> = {
  render: () => (
    <ContextMenu label="오른쪽 클릭 또는 Shift + F10" actions={[{label:"새 파일",groupLabel:"파일",shortcut:"⌘N"},{label:"파일 열기",shortcut:"⌘O"},{label:"저장",shortcut:"⌘S"},{label:"실행 취소",groupLabel:"편집",shortcut:"⌘Z",separatorBefore:true},{label:"다시 실행",shortcut:"⇧⌘Z"},{label:"잘라내기",shortcut:"⌘X",separatorBefore:true},{label:"복사",shortcut:"⌘C"},{label:"붙여넣기",shortcut:"⌘V"},{label:"삭제",shortcut:"⌫",destructive:true,separatorBefore:true}]} />
  ),
};

export const Icons: StoryObj<typeof meta> = {
  render: () => (
    <ContextMenu label="오른쪽 클릭 또는 Shift + F10" actions={[{label:"복사",icon:<Copy size={16} />},{label:"잘라내기",icon:<Scissors size={16} />},{label:"붙여넣기",icon:<ClipboardPaste size={16} />},{label:"삭제",icon:<Trash size={16} />,destructive:true,separatorBefore:true}]} />
  ),
};

export const Destructive: StoryObj<typeof meta> = {
  render: () => (
    <ContextMenu label="오른쪽 클릭 또는 Shift + F10" actions={[{label:"편집",icon:<Pencil size={16} />},{label:"공유",icon:<Share size={16} />},{label:"삭제",icon:<Trash size={16} />,destructive:true,separatorBefore:true}]} />
  ),
};

export const Checkboxes: StoryObj<typeof meta> = {
  render: function CheckboxMenu() {
    const [checked, setChecked] = useState<string[]>([]);
    const options = ["북마크 표시줄 표시","전체 URL 표시","개발자 도구 표시"];
    return <ContextMenu label="오른쪽 클릭 또는 Shift + F10" actions={options.map(label => ({ label, checked: checked.includes(label), run: () => setChecked(values => values.includes(label) ? values.filter(value => value !== label) : [...values, label]) }))} />;
  },
};

export const Radio: StoryObj<typeof meta> = {
  render: function RadioMenu() {
    const [value, setValue] = useState("Pedro Duarte");
    const [theme, setTheme] = useState("라이트");
    return <ContextMenu label="오른쪽 클릭 또는 Shift + F10" actions={[{label:"사람",groupLabel:"사람",radioGroup:{value,onChange:setValue,options:[{ label: "Pedro Duarte" }, { label: "Colm Tuite" }]}},{label:"테마",groupLabel:"테마",separatorBefore:true,radioGroup:{value:theme,onChange:setTheme,options:["라이트","다크","시스템"].map(label=>({label}))}}]} />;
  },
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-2371", "Context menu"]) };
Submenu.parameters = { ...Submenu.parameters, design: figmaDesign(["5851-9328", "하위 메뉴"]) };
Shortcuts.parameters = { ...Shortcuts.parameters, design: figmaDesign(["5851-9336", "단축키"]) };
Groups.parameters = { ...Groups.parameters, design: figmaDesign(["5851-9348", "그룹 목록"]) };
Icons.parameters = { ...Icons.parameters, design: figmaDesign(["5851-9370", "아이콘"]) };
Destructive.parameters = { ...Destructive.parameters, design: figmaDesign(["5851-9403", "위험 동작"]) };
Checkboxes.parameters = { ...Checkboxes.parameters, design: figmaDesign(["5851-9381", "체크박스"]) };
Radio.parameters = { ...Radio.parameters, design: figmaDesign(["5851-9389", "라디오 버튼"]) };
