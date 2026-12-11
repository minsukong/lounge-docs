import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Menu } from "@base-ui/react/menu";
import { Plus } from "lucide-react";
import { Avatar, AvatarGroup } from "./avatar";
import { figmaDesign, figmaFrame } from "../dev/figma-design";
const meta = { title: "Components/A/Avatar", component: Avatar, tags: ["autodocs"], args: { name: "사용자", imageClassName: "grayscale", src: new URL("../dev/assets/forms/avatar.svg", import.meta.url).href },
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-775", "Avatar · 컴포넌트 가이드") },
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Sizes: Story = { render: (args) => <div className="flex items-center gap-3">{(["sm", "default", "lg"] as const).map(size => <Avatar key={size} {...args} size={size} />)}</div> };
export const Fallback: Story = { args: { src: undefined } };


const groupSources = [
  new URL("../dev/assets/forms/avatar.svg", import.meta.url).href,
  new URL("../dev/assets/forms/avatar-2.svg", import.meta.url).href,
  new URL("../dev/assets/forms/avatar-3.svg", import.meta.url).href,
];
export const Group: Story = {
  render: () => <AvatarGroup remaining={3} label="참여자">
    {groupSources.map((src, i) => <Avatar key={src} name={"참여자 " + (i + 1)} size="group" src={src} imageClassName="grayscale" />)}
  </AvatarGroup>,
};
export const StatusBadge: Story = { args: { badge: <span role="img" aria-label="온라인" className="block size-2.5 rounded-full border border-background bg-primary" /> } };


export const BadgeWithIcon: Story = { args: { badge: <Plus aria-label="추가" className="size-3 rounded-full bg-primary text-primary-foreground" /> } };
function Participants() {
  return groupSources.map((src, index) => <Avatar key={src} src={src} size="group" name={`참여자 ${index + 1}`} />);
}
export const AvatarGroupOnly: Story = { render: () => <AvatarGroup label="참여자"><Participants /></AvatarGroup> };
export const GroupWithIcon: Story = { render: () => <AvatarGroup label="참여자"><Participants /><span className="relative grid size-8 place-items-center rounded-full border bg-muted"><Plus size={14} aria-label="추가" /></span></AvatarGroup> };
export const Dropdown: Story = { tags: ["open-state"], render: (args) => <Menu.Root defaultOpen><Menu.Trigger aria-label="계정 메뉴"><Avatar {...args} size="group" /></Menu.Trigger>
  <Menu.Portal><Menu.Positioner sideOffset={4}><Menu.Popup className="tlds-popup">{["프로필", "청구", "설정", "로그아웃"].map(label => <Menu.Item key={label} className="tlds-option">{label}</Menu.Item>)}</Menu.Popup></Menu.Positioner></Menu.Portal>
</Menu.Root> };

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-838", "Avatar"]) };
Sizes.parameters = { ...Sizes.parameters, design: figmaDesign(["5851-4418", "크기"]) };
Group.parameters = { ...Group.parameters, design: figmaDesign(["5851-4387", "아바타 그룹 인원수"]) };
StatusBadge.parameters = { ...StatusBadge.parameters, design: figmaDesign(["5851-4358", "배지"]) };
BadgeWithIcon.parameters = { ...BadgeWithIcon.parameters, design: figmaDesign(["5851-4365", "아이콘이 있는 배지"]) };
AvatarGroupOnly.parameters = { ...AvatarGroupOnly.parameters, design: figmaDesign(["5851-4373", "아바타 그룹"]) };
GroupWithIcon.parameters = { ...GroupWithIcon.parameters, design: figmaDesign(["5851-4402", "아이콘이 있는 아바타 그룹"]) };
Dropdown.parameters = { ...Dropdown.parameters, design: figmaDesign(["5851-4425", "드롭다운"]) };
