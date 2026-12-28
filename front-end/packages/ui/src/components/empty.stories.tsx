import { Avatar, AvatarGroup } from "./avatar";
import { InputGroup } from "./input-group";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LoungeIcon } from "./icon";
import { Bell, Info, RefreshCw } from "lucide-react";
import { Button } from "./button";
import { Empty, EmptyHeader } from "./empty";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/D–F/Empty",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-3136", "Empty · 컴포넌트 가이드"), docs: { description: { component: "데이터나 검색 결과가 없는 상태를 설명하고 다음 행동을 안내합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const avatars = [
  new URL("../dev/assets/forms/avatar.svg", import.meta.url).href,
  new URL("../dev/assets/forms/avatar-2.svg", import.meta.url).href,
  new URL("../dev/assets/forms/avatar-3.svg", import.meta.url).href,
];

function StorageEmpty({ variant = "outline" }: { variant?: "outline" | "muted" }) {
  return <Empty variant={variant} className="max-w-[34.875rem]">
    <EmptyHeader title="Cloud Storage Empty" icon={<LoungeIcon name="cloud" aria-hidden />}><p>Upload files to your cloud storage<br />to access them anywhere.</p></EmptyHeader>
    <Button variant="secondary" size="sm">Upload Files</Button>
  </Empty>;
}
export const Default: Story = { render: () => <StorageEmpty /> };
export const Background: Story = { render: () => <Empty variant="muted" className="min-h-96 max-w-[40rem]"><EmptyHeader title="알림이 없습니다" icon={<Bell aria-hidden />}>새 알림이 없습니다. 새 알림이 여기에 표시됩니다.</EmptyHeader><Button variant="secondary" size="sm"><RefreshCw aria-hidden />새로고침</Button></Empty> };

export const WithAvatar: StoryObj<typeof meta> = {
  render: () => (
    <Empty variant="default" className="max-w-[40rem]"><EmptyHeader title="사용자 오프라인" iconVariant="default" icon={<Avatar name="사용자" size="group" src={avatars[0]} imageClassName="grayscale" />}>사용자가 오프라인 상태입니다. 메시지를 남기거나 나중에 다시 시도해 주세요.</EmptyHeader><Button size="sm">메시지 남기기</Button></Empty>
  ),
};

export const WithAvatarGroup: StoryObj<typeof meta> = {
  render: () => (
    <Empty variant="default" className="max-w-[40rem]"><EmptyHeader title="팀원이 없습니다" iconVariant="default" icon={<AvatarGroup label="팀원">{avatars.map((src, i) => <Avatar key={src} name={`팀원 ${i + 1}`} src={src} imageClassName="grayscale" />)}</AvatarGroup>}>팀원을 프로젝트에 초대해 협업해 보세요.</EmptyHeader><Button size="sm"><LoungeIcon name="plus" />멤버 초대</Button></Empty>
  ),
};

export const WithInputGroup: StoryObj<typeof meta> = {
  render: () => (
    <Empty variant="default" className="max-w-[40rem]"><EmptyHeader title="404 · 페이지를 찾을 수 없음">찾고 있는 페이지가 없습니다. 아래에서 필요한 항목을 검색해 주세요.</EmptyHeader><InputGroup className="max-w-72"><LoungeIcon name="search" aria-hidden /><input aria-label="검색" placeholder="입력란" /><Info aria-hidden className="text-muted-foreground" /></InputGroup><small className="text-sm text-muted-foreground">도움이 필요하신가요? 고객지원에 문의하세요.</small></Empty>
  ),
};

// 제휴카드·마이페이지·판매채널 화면에서 쓰는 형태
export const Page: Story = { name: "화면 전체 빈 상태", render: () => <Empty variant="default"><EmptyHeader size="page" title="검색 결과가 없어요" icon={<LoungeIcon name="search" aria-hidden />}>다른 검색어로 다시 찾아보세요.</EmptyHeader></Empty>, parameters: { design: figmaDesign(["7332-66181", "화면 전체 빈 상태"]) } };

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-3160", "Outline"]) };
Background.parameters = { ...Background.parameters, design: figmaDesign(["5851-11355", "배경"]) };
WithAvatar.parameters = { ...WithAvatar.parameters, design: figmaDesign(["5851-11367", "아바타"]) };
WithAvatarGroup.parameters = { ...WithAvatarGroup.parameters, design: figmaDesign(["5851-11379", "아바타 그룹"]) };
WithInputGroup.parameters = { ...WithInputGroup.parameters, design: figmaDesign(["5851-11391", "입력 그룹"]) };
