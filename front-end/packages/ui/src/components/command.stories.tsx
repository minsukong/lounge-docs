import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  Bell, Calculator, Calendar, CircleHelp, ClipboardPaste, Code, Copy, CreditCard, FileText, Folder, FolderX, House, Image,
  Inbox, LayoutGrid, List, Plus, Scissors, Settings, Smile, Trash, UserRound, ZoomIn, ZoomOut, type LucideIcon,
} from "lucide-react";
import { fn } from "storybook/test";
import { Command } from "./command";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = { title: "Components/C/Command", component: Command, tags: ["autodocs"], args: { placeholder: "Type a command or search...", groupLabel: "Suggestions", actions: ["Calendar", "Search Emoji", "Calculator"].map(label => ({ label, run: fn() })) },
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-2298", "Command · 컴포넌트 가이드") },
} satisfies Meta<typeof Command>;
export default meta;
type Story = StoryObj<typeof meta>;

const placeholder = "명령을 입력하거나 검색해 주세요.";
const item = (group: string, label: string, Icon: LucideIcon, shortcut?: string) => ({ group, label, shortcut, icon: <Icon aria-hidden />, run: fn() });
const settings = [
  item("설정", "프로필", UserRound, "⌘P"), item("설정", "청구", CreditCard, "⌘B"), item("설정", "설정", Settings, "⌘S"),
];

export const Default: Story = {};

export const Shortcuts: Story = { args: { placeholder, groupLabel: undefined, actions: settings } };

export const Groups: Story = {
  args: { placeholder, groupLabel: undefined, actions: [
    item("제안", "달력", Calendar), item("제안", "이모지 검색", Smile), item("제안", "계산기", Calculator), ...settings,
  ] },
};

export const Scrollable: Story = {
  args: { placeholder, groupLabel: undefined, actions: [
    item("탐색", "홈", House, "⌘H"), item("탐색", "받은편지함", Inbox, "⌘I"), item("탐색", "문서", FileText, "⌘D"), item("탐색", "폴더", Folder, "⌘F"),
    item("동작 목록", "새 파일", Plus, "⌘N"), item("동작 목록", "새 폴더", FolderX, "⇧⌘N"), item("동작 목록", "복사", Copy, "⌘C"),
    item("동작 목록", "잘라내기", Scissors, "⌘X"), item("동작 목록", "붙여넣기", ClipboardPaste, "⌘V"), item("동작 목록", "삭제", Trash, "⌫"),
    item("보기", "그리드 보기", LayoutGrid), item("보기", "목록 보기", List), item("보기", "확대", ZoomIn, "⌘-"), item("보기", "축소", ZoomOut, "⌘+"),
    item("계정", "프로필", UserRound, "⌘P"), item("계정", "청구", CreditCard, "⌘B"), item("계정", "설정", Settings, "⌘S"),
    item("계정", "알림", Bell), item("계정", "도움말 및 지원", CircleHelp),
    item("도구", "계산기", Calculator), item("도구", "달력", Calendar), item("도구", "이미지 편집기", Image), item("도구", "코드 편집기", Code),
  ] },
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-2322", "Dialog"]) };
Shortcuts.parameters = { ...Shortcuts.parameters, design: figmaDesign(["5851-7647", "단축키"]) };
Groups.parameters = { ...Groups.parameters, design: figmaDesign(["5851-7659", "그룹 목록"]) };
Scrollable.parameters = { ...Scrollable.parameters, design: figmaDesign(["5851-7678", "스크롤 가능"]) };
