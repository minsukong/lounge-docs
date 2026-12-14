import Image from "next/image";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "./button";
import { LoungeIcon } from "./icon";
import { Personalization } from "./personalization";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const cards = [
  {
    id: "sh",
    name: "신한카드 The BEST-F (SKYPASS)",
    image: new URL("../dev/assets/card-sh-best.png", import.meta.url).href,
    allowance: "회수 제한 없음",
    uses: "사용 5회",
    cta: "전세계 라운지 받기",
    ctaIcon: "download",
  },
  {
    id: "samsung",
    name: "메리어트 본보이 더 프레스티지™ 삼성카드",
    image: new URL("../dev/assets/card-marriott.png", import.meta.url).href,
    allowance: "월 6회 / 연 12회",
    uses: "사용 3회",
    cta: "이용권 보기",
    ctaIcon: "arrow",
  },
  {
    id: "woori",
    name: "우리카드 다이너스클럽 포인트",
    image: new URL("../dev/assets/card-diners.png", import.meta.url).href,
    allowance: "월 6회 / 연 12회",
    uses: "사용 3회",
    cta: "이용권 받기",
    ctaIcon: "download",
  },
].map(({ image, cta, ctaIcon, ...card }) => ({
  ...card,
  artwork: <Image unoptimized width={68} height={107} src={image} alt="" />,
  action: (
    <Button size="xs" variant="outline" className="w-full justify-between bg-muted/50 text-sm">
      <span className="inline-flex items-center gap-1">
        <LoungeIcon name="ticket" size={18} aria-hidden className="text-primary" />
        {cta}
      </span>
      {ctaIcon === "download" ? <Download aria-hidden /> : <ArrowRight aria-hidden />}
    </Button>
  ),
}));
const journey = {
  passenger: "GIL DONG HONG",
  passLabel: "BOARDING PASS",
  countdown: "여행 D-7",
  date: "2026.10.01 14:00",
  flight: "OZ745",
  from: "ICN 인천",
  to: "MEL 멜버른",
  details: [
    { label: "출발", value: "T1" },
    { label: "체크인카운터", value: "H" },
    { label: "출국장", value: "3번" },
    { label: "탑승구", value: "(-)" },
  ],
};
/** 출발 당일: 주황(journey-today) 탑승권, 터미널·탑승구 확정 */
const departureDay = {
  ...journey,
  tone: "today" as const,
  countdown: "여행 D-day",
  details: [
    { label: "출발", value: "T2" },
    { label: "체크인카운터", value: "H" },
    { label: "출국장", value: "3번" },
    { label: "탑승구", value: "222" },
  ],
};
export const JourneyToday: Story = { name: "출발 당일", args: { cards, journey: departureDay } };
const meta = {
  title: "Components/P–R/Personalization",
  component: Personalization,
  tags: ["autodocs"],
  args: { onAddCard: fn(), onAddJourney: fn(), onDiscoverCards: fn() },
  // 컴포넌트는 폭을 꽉 채우고, 검수 폭은 Storybook 툴바 '콘텐츠 폭'으로 바꿉니다.,
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("6166-15038", "Personalization · 컴포넌트 가이드"), contentWidth: 335 },
} satisfies Meta<typeof Personalization>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const CardRegistered: Story = { args: { cards } };
export const JourneyRegistered: Story = { args: { cards, journey } };
export const EsimRegistered: Story = {
  args: {
    cards,
    journey,
    esim: {
      title: "더라운지 eSIM",
      remaining: "4.5GB 남음",
      total: "10GB",
      fraction: 0.45,
      updated: "29초전 업데이트",
      onRefresh: fn(),
    },
  },
};

function HomeState({ title, ...props }: { title: string } & React.ComponentProps<typeof Personalization>) {
  return <div className="grid w-[var(--storybook-content-width,335px)] max-w-full shrink-0 gap-3"><h3 className="font-bold">{title}</h3><Personalization {...props} /></div>;
}

export const CardStates: Story = {
  parameters: { contentWidth: 335, contentWidthLayout: "columns" },
  render: args => <div className="flex w-max flex-wrap gap-6">
    <HomeState {...args} title="로그인 · 미등록" />
    <HomeState {...args} title="카드 등록 후" cards={cards} />
  </div>,
};
export const JourneyStates: Story = {
  parameters: { contentWidth: 335, contentWidthLayout: "columns" },
  render: args => <div className="flex w-max flex-wrap gap-6">
    <HomeState {...args} title="여정 등록 후" cards={cards} journey={journey} />
    <HomeState {...args} title="출발 당일" cards={cards} journey={departureDay} />
    <HomeState {...args} {...EsimRegistered.args} title="eSIM 등록 후" />
  </div>,
};

// Figma 원본 프레임 연결(Storybook Design 탭)
CardStates.parameters = { ...CardStates.parameters, design: figmaDesign(["6166-15115", "홈 적용 예시 1"]) };
JourneyStates.parameters = { ...JourneyStates.parameters, design: figmaDesign(["6166-15232", "홈 적용 예시 2"]) };
JourneyToday.parameters = { ...JourneyToday.parameters, design: figmaDesign(["6958-29051", "출발 당일 탑승권"]) };
