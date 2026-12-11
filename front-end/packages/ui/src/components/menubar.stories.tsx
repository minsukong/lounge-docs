import { File, FolderOpen, Save } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { fn } from "storybook/test";
import { Menubar } from "./menubar";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/K–N/Menubar",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-4827", "Menubar · 컴포넌트 가이드"), docs: { description: { component: "데스크톱 화면에서 여러 명령 메뉴를 한 줄로 제공할 때 사용합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Example({ open }: { open?: boolean }) {
  const [bookmarks, setBookmarks] = useState(false);
  const [urls, setUrls] = useState(true);
  return <Menubar menus={[
    { label: "View", defaultOpen: open, actions: [
      { label: "Always Show Bookmarks Bar", checked: bookmarks, run: () => setBookmarks(!bookmarks) },
      { label: "Always Show Full URLs", checked: urls, run: () => setUrls(!urls) },
      { label: "New Incognito Window", disabled: true }, { label: "Reload", shortcut: "⌘R", separatorBefore: true, run: fn() }, { label: "Force Reload", shortcut: "⇧⌘R", run: fn() }
    ] },
    { label: "Format", actions: [{ label: "굵게", run: fn() }] }
  ]} />;
}
export const Default: Story = { render: () => <Example /> };
export const Open: Story = { tags: ["open-state"], render: () => <Example open /> };

export const Radio: StoryObj<typeof meta> = { tags: ["open-state"],
  render: function Profiles() {
    const [value,setValue]=useState("Andy");
    return <Menubar menus={[{label:"프로필",defaultOpen:true,actions:[{label:"프로필",radioGroup:{value,onChange:setValue,options:["Andy","Benoit","Luis"].map(label => ({label}))}},{label:"편집",separatorBefore:true},{label:"프로필 추가…"}]},{label:"테마",actions:[{label:"라이트"},{label:"다크"}]}]} />;
  },
};

export const Submenu: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <Menubar menus={[{label:"파일",defaultOpen:true,actions:[{label:"공유",children:[{label:"이메일"}]},{label:"인쇄…",shortcut:"⌘P"}]},{label:"편집",actions:[{label:"복사"}]}]} />
  ),
};

export const WithIcons: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <Menubar menus={[{label:"파일",defaultOpen:true,actions:[{label:"새 파일",icon:<File size={16} />,shortcut:"⌘N"},{label:"폴더 열기",icon:<FolderOpen size={16} />},{label:"저장",icon:<Save size={16} />,shortcut:"⌘S"}]},{label:"더 보기",actions:[{label:"설정"}]}]} />
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Open.parameters = { ...Open.parameters, design: figmaDesign(["5843-4851", "Menubar"]) };
Radio.parameters = { ...Radio.parameters, design: figmaDesign(["5851-13823", "라디오 버튼"]) };
Submenu.parameters = { ...Submenu.parameters, design: figmaDesign(["5851-13834", "하위 메뉴"]) };
WithIcons.parameters = { ...WithIcons.parameters, design: figmaDesign(["5851-13845", "아이콘 포함"]) };
