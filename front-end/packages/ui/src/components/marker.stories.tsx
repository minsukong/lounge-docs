import { Button } from "./button";
import { GitBranch, Search, FileText, BookOpenCheck, RotateCcw } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LoungeIcon } from "./icon";
import { Marker } from "./marker";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/K–N/Marker",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-4783", "Marker · 컴포넌트 가이드"), docs: { description: { component: "특정 텍스트나 영역에 짧은 표식으로 주목할 지점을 표시합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <div className="grid w-full max-w-96 gap-8"><Marker>A default marker for inline notes.</Marker><Marker variant="separator">A separator marker</Marker><Marker variant="border">A border marker for row boundaries.</Marker></div> };
export const Status: Story = { render: () => <div className="grid max-w-md gap-2"><Marker variant="status">대화 요약 중</Marker><Marker variant="separator"><LoungeIcon name="loader-circle" aria-hidden className="size-4 motion-safe:animate-spin" />테스트 실행 중</Marker></div> };

export const Shimmer: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid gap-2 motion-safe:animate-pulse"><Marker>생각 중…</Marker><Marker>파일 4개 읽는 중</Marker></div>
  ),
};

export const Separator: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid max-w-md gap-2">{["오늘","42초 동안 작업","대화 요약 완료"].map(label => <Marker key={label} variant="separator">{label}</Marker>)}</div>
  ),
};

export const Border: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid max-w-md gap-2"><Marker variant="border"><GitBranch size={16} />release-candidate로 전환</Marker><Marker variant="border"><Search size={16} />관련 파일 8개 검토 완료</Marker><Marker variant="border"><FileText size={16} />구현 메모 열기</Marker></div>
  ),
};

export const WithIcon: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid max-w-md gap-2"><Marker><GitBranch size={16} />새 브랜치로 전환</Marker><Marker><Search size={16} />파일 4개 확인 완료</Marker><Marker><BookOpenCheck size={16} />동기화 완료</Marker></div>
  ),
};

export const LinksAndButtons: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid justify-items-start gap-2"><Marker><a className="flex items-center gap-2" href="#pull-request"><GitBranch size={16} />풀 리퀘스트 보기</a></Marker><Marker><Button size="xs" variant="ghost"><RotateCcw />이 변경 되돌리기</Button></Marker></div>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-4807", "Group"]) };
Status.parameters = { ...Status.parameters, design: figmaDesign(["5851-13782", "상태"]) };
Shimmer.parameters = { ...Shimmer.parameters, design: figmaDesign(["5851-13788", "반짝임 효과"]) };
Separator.parameters = { ...Separator.parameters, design: figmaDesign(["5851-13794", "구분선"]) };
Border.parameters = { ...Border.parameters, design: figmaDesign(["5851-13801", "테두리"]) };
WithIcon.parameters = { ...WithIcon.parameters, design: figmaDesign(["5851-13808", "아이콘 포함"]) };
LinksAndButtons.parameters = { ...LinksAndButtons.parameters, design: figmaDesign(["5851-13815", "링크와 버튼"]) };
