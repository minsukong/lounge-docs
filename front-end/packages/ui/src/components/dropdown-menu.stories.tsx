import { useState } from "react";
import {
  BadgeCheck, Bell, Building2, CircleHelp, CreditCard, Download, Eye, File, FileText, Folder, FolderOpen, LogOut, Mail,
  MessageSquare, Palette, PanelsTopLeft, Pencil, Save, Settings, Share, Trash, User, Wallet,
} from "lucide-react";
import { Avatar as UserAvatar } from "./avatar";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn, userEvent, within } from "storybook/test";
import { DropdownMenu, type DropdownAction } from "./dropdown-menu";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/D–F/Dropdown Menu",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-3087", "Dropdown Menu · 컴포넌트 가이드"), docs: { description: { component: "더보기 등 트리거에 연결된 짧은 동작 목록에 사용합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const actions: DropdownAction[] = [
  { label: "프로필", run: fn() }, { label: "결제 정보", run: fn() }, { label: "설정", run: fn() },
  { label: "GitHub", run: fn(), separatorBefore: true }, { label: "고객 지원", run: fn() }, { label: "API", disabled: true },
];

export const Default: Story = { render: () => <DropdownMenu label="메뉴 열기" heading="내 계정" actions={actions} /> };
export const Open: Story = { tags: ["open-state"], render: () => <DropdownMenu label="Open" heading="My Account" actions={["Profile","Billing","Settings","Github","Support","API"].map(label=>({label,disabled:label==="API",separatorBefore:label==="Github",run:fn()}))} defaultOpen /> };
export const Submenu: Story = { tags: ["open-state"],
  render: () => <DropdownMenu label="열기" heading="팀" defaultOpen actions={[
    {label:"사용자 초대",children:[{label:"이메일",run:fn()},{label:"메시지",run:fn()},{label:"더 많은 옵션",children:[{label:"관리자에게 요청",run:fn()}]},{label:"고급 설정…",separatorBefore:true,run:fn()}]},
    {label:"새 팀",shortcut:"⌘+T",run:fn()},
  ]} />,
  play: async () => { await userEvent.click(await within(document.body).findByRole("menuitem", { name: "사용자 초대" })); },
};

export const Shortcuts: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <DropdownMenu defaultOpen label="열기" heading="내 계정" actions={[{label:"프로필",shortcut:"⇧⌘P"},{label:"청구",shortcut:"⌘B"},{label:"설정",shortcut:"⌘S"},{label:"로그아웃",shortcut:"⇧⌘Q",separatorBefore:true}]} />
  ),
};

export const Icons: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <DropdownMenu defaultOpen label="열기" actions={[{label:"프로필",icon:<User size={16} />},{label:"청구",icon:<CreditCard size={16} />},{label:"설정",icon:<Settings size={16} />},{label:"로그아웃",icon:<LogOut size={16} />,destructive:true,separatorBefore:true}]} />
  ),
};

export const Destructive: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <DropdownMenu defaultOpen label="동작 목록" actions={[{label:"편집",icon:<Pencil size={16} />},{label:"공유",icon:<Share size={16} />},{label:"삭제",icon:<Trash size={16} />,destructive:true,separatorBefore:true}]} />
  ),
};

const avatarSrc = new URL("../dev/assets/selection/sidebar-avatar.png", import.meta.url).href;

export const Avatar: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <DropdownMenu defaultOpen label="계정 메뉴" trigger={<UserAvatar name="사용자" size="group" src={avatarSrc} />} actions={[
      {label:"계정",icon:<BadgeCheck />,run:fn()},{label:"청구",icon:<CreditCard />,run:fn()},{label:"알림",icon:<Bell />,run:fn()},
      {label:"로그아웃",icon:<LogOut />,separatorBefore:true,run:fn()},
    ]} />
  ),
};

export const Complex: StoryObj<typeof meta> = { tags: ["open-state"],
  render: function ComplexMenu() {
    const [theme, setTheme] = useState("시스템");
    return <DropdownMenu defaultOpen label="복합 메뉴" actions={[
      {label:"새 파일",groupLabel:"파일",icon:<File />,shortcut:"⌘N",run:fn()},
      {label:"새 폴더",icon:<Folder />,shortcut:"⇧⌘N",run:fn()},
      {label:"최근 항목 열기",icon:<FolderOpen />,children:[{label:"lounge-기획안.pdf",run:fn()},{label:"2월 정산.xlsx",run:fn()}]},
      {label:"저장",icon:<Save />,shortcut:"⌘+T",separatorBefore:true,run:fn()},
      {label:"내보내기",icon:<Download />,shortcut:"⇧⌘E",run:fn()},
      {label:"사이드바 표시",groupLabel:"보기",separatorBefore:true,icon:<Eye />,children:[{label:"항상 표시",run:fn()},{label:"자동 숨김",run:fn()}]},
      {label:"상태 표시줄 표시",icon:<PanelsTopLeft />,run:fn()},
      {label:"테마",icon:<Palette />,children:[{label:"테마",radioGroup:{value:theme,onChange:setTheme,options:["라이트","다크","시스템"].map(label=>({label}))}}]},
      {label:"프로필",groupLabel:"계정",separatorBefore:true,icon:<User />,shortcut:"⇧⌘P",run:fn()},
      {label:"청구",icon:<CreditCard />,run:fn()},
      {label:"설정",icon:<Settings />,children:[{label:"일반",run:fn()},{label:"알림",run:fn()}]},
      {label:"도움말 및 지원",icon:<CircleHelp />,separatorBefore:true,run:fn()},
      {label:"문서",icon:<FileText />,run:fn()},
      {label:"로그아웃",icon:<LogOut />,shortcut:"⇧⌘Q",destructive:true,separatorBefore:true,run:fn()},
    ]} />;
  },
};

export const Checkboxes: StoryObj<typeof meta> = { tags: ["open-state"],
  render: function CheckboxMenu() {
    const [checked, setChecked] = useState<string[]>(["상태 표시줄"]);
    const options = ["상태 표시줄","활동 표시줄","패널"];
    return <DropdownMenu defaultOpen label="열기" actions={options.map((label,index) => ({ label, disabled: label === "활동 표시줄", groupLabel: index === 0 ? "화면 표시" : undefined, checked: checked.includes(label), run: () => setChecked(values => values.includes(label) ? values.filter(value => value !== label) : [...values, label]) }))} />;
  },
};

export const CheckboxIcons: StoryObj<typeof meta> = { tags: ["open-state"],
  render: function CheckboxMenu() {
    const [checked, setChecked] = useState<string[]>(["이메일 알림","푸시 알림"]);
    const options = ["이메일 알림","문자 알림","푸시 알림"];
    return <DropdownMenu defaultOpen label="알림" actions={options.map((label,index) => ({ label, groupLabel: index === 0 ? "알림 환경 설정" : undefined, icon: [<Mail key="mail" size={16} />, <MessageSquare key="message" size={16} />, <Bell key="bell" size={16} />][index], checked: checked.includes(label), run: () => setChecked(values => values.includes(label) ? values.filter(value => value !== label) : [...values, label]) }))} />;
  },
};

export const RadioGroup: StoryObj<typeof meta> = { tags: ["open-state"],
  render: function RadioMenu() {
    const [value, setValue] = useState("위쪽");
    return <DropdownMenu defaultOpen label="열기" actions={[{label:"패널 위치",groupLabel:"패널 위치",radioGroup:{value,onChange:setValue,options:[{ label: "위쪽" }, { label: "아래쪽" }, { label: "오른쪽" }]}}]} />;
  },
};

export const RadioIcons: StoryObj<typeof meta> = { tags: ["open-state"],
  render: function RadioMenu() {
    const [value, setValue] = useState("신용카드");
    return <DropdownMenu defaultOpen label="결제 수단" actions={[{label:"결제 수단",groupLabel:"결제 수단 선택",radioGroup:{value,onChange:setValue,options:[{ label: "신용카드", icon: <CreditCard size={16} /> }, { label: "PayPal", icon: <Wallet size={16} /> }, { label: "계좌 이체", icon: <Building2 size={16} /> }]}}]} />;
  },
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Open.parameters = { ...Open.parameters, design: figmaDesign(["5843-3111", "Frame 30"]) };
Submenu.parameters = { ...Submenu.parameters, design: figmaDesign(["5851-10103", "하위 메뉴"]) };
Shortcuts.parameters = { ...Shortcuts.parameters, design: figmaDesign(["5851-10116", "단축키"]) };
Icons.parameters = { ...Icons.parameters, design: figmaDesign(["5851-10127", "아이콘"]) };
Destructive.parameters = { ...Destructive.parameters, design: figmaDesign(["5851-10169", "위험 동작"]) };
Avatar.parameters = { ...Avatar.parameters, design: figmaDesign(["5851-10179", "아바타"]) };
Complex.parameters = { ...Complex.parameters, design: figmaDesign(["5851-10189", "복합 구성 · 1"]) };
Checkboxes.parameters = { ...Checkboxes.parameters, design: figmaDesign(["5851-10137", "체크박스"]) };
CheckboxIcons.parameters = { ...CheckboxIcons.parameters, design: figmaDesign(["5851-10145", "아이콘이 있는 체크박스"]) };
RadioGroup.parameters = { ...RadioGroup.parameters, design: figmaDesign(["5851-10153", "라디오 그룹"]) };
RadioIcons.parameters = { ...RadioIcons.parameters, design: figmaDesign(["5851-10161", "아이콘이 있는 라디오 버튼"]) };
