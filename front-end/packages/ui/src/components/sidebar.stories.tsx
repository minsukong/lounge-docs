import { ChartPie, Frame, Terminal } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LoungeIcon } from "./icon";
import { Sidebar } from "./sidebar";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const items = [
  { label: "Playground", href: "#playground", group: "Platform", icon: <Terminal />, children: [
    { label: "History", href: "#history", current: true }, { label: "Starred", href: "#starred" }, { label: "Settings", href: "#playground-settings" }
  ] },
  { label: "Models", href: "#models", group: "Platform", icon: <LoungeIcon name="bot" />, children: [
    { label: "Genesis", href: "#genesis" }, { label: "Explorer", href: "#explorer" }, { label: "Quantum", href: "#quantum" }
  ] },
  { label: "Documentation", href: "#documentation", group: "Platform", icon: <LoungeIcon name="book-open" />, children: [
    { label: "Introduction", href: "#introduction" }, { label: "Get Started", href: "#get-started" }, { label: "Tutorials", href: "#tutorials" }, { label: "Changelog", href: "#changelog" }
  ] },
  { label: "Settings", href: "#settings", group: "Platform", icon: <LoungeIcon name="settings2" />, children: [
    { label: "General", href: "#general" }, { label: "Team", href: "#team" }, { label: "Billing", href: "#billing" }, { label: "Limits", href: "#limits" }
  ] },
  { label: "Design Engineering", href: "#design", group: "Projects", hideWhenCollapsed: true, icon: <Frame /> },
  { label: "Sales & Marketing", href: "#sales", group: "Projects", hideWhenCollapsed: true, icon: <ChartPie /> },
  { label: "Travel", href: "#travel", group: "Projects", hideWhenCollapsed: true, icon: <LoungeIcon name="map" /> },
  { label: "More", href: "#more", group: "Projects", hideWhenCollapsed: true, icon: <LoungeIcon name="ellipsis" /> },
];
const avatar = new URL("../dev/assets/selection/sidebar-avatar.png", import.meta.url).href;
function Example({ defaultExpanded = true }: { defaultExpanded?: boolean }) {
  return <div className="h-[38rem] max-h-[90vh]">
    <Sidebar items={items} defaultExpanded={defaultExpanded}
      organization={{title:"Acme Inc", detail:"Enterprise", image:<span className="grid size-8 place-items-center rounded-lg bg-foreground text-background"><LoungeIcon name="gallery-vertical-end" size={16} /></span>}}
      profile={{title:"shadcn",detail:"m@example.com",image:<span className="block size-8 rounded-full bg-cover bg-center" style={{ backgroundImage: 'url("' + avatar + '")' }} />}}
    />
  </div>;
}
const meta = {
  title: "Components/S/Sidebar",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-6827", "Sidebar · 컴포넌트 가이드"), docs: { description: { component: "보조 탐색의 헤더·그룹·프로필을 유지하고 축약 상태에서는 아이콘으로 이동합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <Example /> };
export const BothStates: Story = { render: () => <div className="flex flex-wrap items-start gap-7"><Example defaultExpanded={false} /><Example /></div> };
export const Collapsed: Story = { render: () => <Example defaultExpanded={false} /> };

// Figma 원본 프레임 연결(Storybook Design 탭)
BothStates.parameters = { ...BothStates.parameters, design: figmaDesign(["5843-6851", "Sidebar"]) };
