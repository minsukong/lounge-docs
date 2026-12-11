import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Banner, BannerArtwork } from "./banner";
import { useState } from "react";
import { Indicator } from "./indicator";
import { Button } from "./button";
import { figmaDesign } from "../dev/figma-design";

const meta = {
  title: "Components/B/Banner",
  component: Banner,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 335 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    variant: "actions",
    artwork: <BannerArtwork kind="affiliate" />,
    children: (
      <>
        더라운지 <b>회원 10명 중 9명</b>은<br />
        제휴카드로 <b>라운지를 무료 이용</b>하고 있어요
      </>
    ),
    actions: (
      <>
        <Button variant="secondary" size="sm">
          Button
        </Button>
        <Button size="sm">Button</Button>
      </>
    ),
  },
} satisfies Meta<typeof Banner>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">CTA형 · 카드 등록 안내 예시</h3><p className="text-sm text-muted-foreground">이미지와 안내 문구, 주요 CTA 및 보조 CTA를 배치합니다. 등록 상태는 Personalization에서 관리합니다.</p><Story /></section>],};
export const Points: Story = {
  args: {
    variant: "info",
    heading: "광고 보고 포인트 받기",
    children: "매일 선물상자 열고 포인트 받아가세요.",
    artwork: <BannerArtwork kind="points" />,
    actions: undefined,
  },
};
export const Location: Story = {
  render: function LocationBanner(args) {
    const [playing, setPlaying] = useState(true);
    return (
      <Banner
        {...args}
        indicator={
          <Indicator
            current={1}
            total={10}
            playing={playing}
            onTogglePlayback={() => setPlaying(!playing)}
          />
        }
      />
    );
  },
  args: {
    variant: "info",
    heading: "인천국제공항 라운지 위치",
    children: "탑승게이트에서 가까운 라운지는 어디?",
    artwork: <BannerArtwork kind="location" />,
    actions: undefined,
  },
};

export const InfoExamples: Story = {
  render: function InfoExamples() {
    const [playing, setPlaying] = useState(true);
    return <section className="grid gap-4">
      <h3 className="font-bold">안내형 · 포인트 / 라운지 위치</h3>
      <p className="text-sm">짧은 제목과 보조 설명, 이미지로 정보를 전달합니다. 필요한 경우 Indicator를 사용합니다.</p>
      <Banner {...Points.args} />
      <Banner {...Location.args} indicator={<Indicator current={1} total={10} playing={playing} onTogglePlayback={() => setPlaying(value => !value)} />} />
    </section>;
  },
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5851-4735", "버튼이 있는 배너"]) };
InfoExamples.parameters = { ...InfoExamples.parameters, design: figmaDesign(["5851-4743", "안내 배너"]) };
