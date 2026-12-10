import { Button } from "./button";
import { GitBranch, Search, FileText, BookOpenCheck, RotateCcw } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LoungeIcon } from "./icon";
import { Marker } from "./marker";

const meta = {
  title: "Components/K–N/Marker",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "특정 텍스트나 영역에 짧은 표식으로 주목할 지점을 표시합니다." } } },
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
