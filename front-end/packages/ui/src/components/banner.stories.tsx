import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Banner, BannerArtwork, BannerHighlight, BannerSlide, BannerSwiper, bannerHeroBackgrounds } from "./banner";
import { Button } from "./button";
import { figmaDesign } from "../dev/figma-design";

const meta = {
  title: "Components/B/Banner",
  component: Banner,
  tags: ["autodocs"],
  decorators: [
    // 히어로 배너는 화면 폭을 꽉 채우므로(앱 wrap 최대 48rem) 335px 제한을 두지 않습니다.
    (Story, context) =>
      context.parameters.bannerWidth === "full" ? (
        <div className="mx-auto w-full max-w-3xl">
          <Story />
        </div>
      ) : (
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
const pointsSlide = (
  <Banner variant="info" heading="광고 보고 포인트 받기" artwork={<BannerArtwork kind="points" />}>
    매일 선물상자 열고 포인트 받아가세요.
  </Banner>
);
// 라운지 위치 안내 예시(Figma는 1 / 10). 실제 목록은 운영 콘텐츠로 받습니다.
const locationSlides = [
  ["인천국제공항 라운지 위치", "탑승게이트에서 가까운 라운지는 어디?"],
  ["김포국제공항 라운지 위치", "출발 전 잠깐 쉬어갈 라운지를 찾아보세요."],
  ["김해국제공항 라운지 위치", "국제선 출국장 근처 라운지를 안내해요."],
].map(([heading, text]) => (
  <Banner key={heading} variant="info" heading={heading} artwork={<BannerArtwork kind="location" />}>
    {text}
  </Banner>
));

/** 안내형 · 한 장: 넘길 항목이 없으면 번호와 정지 버튼을 숨깁니다. */
export const Points: Story = {
  name: "안내형 · 포인트 (한 장)",
  render: () => <BannerSwiper type="info" aria-label="포인트 안내">{pointsSlide}</BannerSwiper>,
};

/** 안내형 · 여러 장: 오른쪽 아래 작은 번호(20px)와 정지 버튼, 자동 넘김 4초(임시). */
export const Location: Story = {
  name: "안내형 · 라운지 위치 (여러 장)",
  render: () => <BannerSwiper type="info" aria-label="라운지 위치 안내">{locationSlides}</BannerSwiper>,
};

export const InfoExamples: Story = {
  name: "안내형 · 예시 모음",
  render: () => (
    <section className="grid gap-4">
      <h3 className="font-bold">안내형 · 포인트 / 라운지 위치</h3>
      <p className="text-sm">짧은 제목과 보조 설명, 이미지로 정보를 전달합니다. 여러 장이면 BannerSwiper type=&quot;info&quot;로 넘기고 번호를 보여 줍니다.</p>
      <BannerSwiper type="info" aria-label="포인트 안내">{pointsSlide}</BannerSwiper>
      <BannerSwiper type="info" aria-label="라운지 위치 안내">{locationSlides}</BannerSwiper>
    </section>
  ),
};

/* ---------------- 넘기는 배너(BannerSwiper) ---------------- */

const heroArtwork = new URL("./assets/banner-hero-lounge.png", import.meta.url).href;
const heroImage = new URL("./assets/banner-hero-sample.png", import.meta.url).href;
const heroTitle = (
  <>
    <b>돌아오는 공항</b>에서도
    <br />
    <BannerHighlight>해외라운지</BannerHighlight> 쉽게 찾기!
  </>
);
// 광고 예시 이미지(임시). 실제 광고 이미지는 광고 운영 쪽에서 받아 넣습니다.
const adSamples = [
  { src: new URL("./assets/banner-ad-sample-1.png", import.meta.url).href, alt: "라운지 이용권 첫 구매 시 10% 캐시백 (최대 3만원)" },
  { src: new URL("./assets/banner-ad-sample-2.png", import.meta.url).href, alt: "공항 라운지 지금 예약하면 2,000P 적립 (선착순 1,000명)" },
  { src: new URL("./assets/banner-ad-sample-3.png", import.meta.url).href, alt: "해외여행자 보험 가입 고객 전원 라운지 무료 (기간 한정)" },
];

/** 히어로 · 코드형: 배경색(운영 콘텐츠 값) + 글자(Pretendard) + 그림. Figma 배경색 5종 예시. 자동 넘김 4초(임시), 정지 버튼. */
export const HeroCode: Story = {
  name: "히어로 · 코드형 (배경색 + 글자)",
  parameters: { bannerWidth: "full" },
  render: () => (
    <BannerSwiper type="hero" aria-label="이벤트 배너">
      {bannerHeroBackgrounds.map((background) => (
        <BannerSlide key={background} background={background} accent="#2169EF" artwork={heroArtwork} title={heroTitle} href="#" />
      ))}
    </BannerSwiper>
  ),
};

/** 히어로 · 이미지형: 글자를 포함한 배너 전체를 이미지 한 장으로 넣습니다. 디자인 글꼴이 필요한 배너는 이 방식. */
export const HeroImage: Story = {
  name: "히어로 · 이미지형 (배너 전체 이미지)",
  parameters: { bannerWidth: "full" },
  render: () => (
    <BannerSwiper type="hero" aria-label="이벤트 배너">
      {bannerHeroBackgrounds.map((background) => (
        <BannerSlide key={background} variant="image" src={heroImage} alt="돌아오는 공항에서도 해외라운지 쉽게 찾기!" background="#D8E4F3" href="#" />
      ))}
    </BannerSwiper>
  ),
};

/** 히어로 · 코드형과 이미지형 섞기 */
export const HeroMixed: Story = {
  name: "히어로 · 코드형 + 이미지형",
  parameters: { bannerWidth: "full" },
  render: () => (
    <BannerSwiper type="hero" aria-label="이벤트 배너">
      <BannerSlide background={bannerHeroBackgrounds[0]} accent="#2169EF" artwork={heroArtwork} title={heroTitle} />
      <BannerSlide variant="image" src={heroImage} alt="돌아오는 공항에서도 해외라운지 쉽게 찾기!" background="#D8E4F3" />
    </BannerSwiper>
  ),
};

/** 히어로 · 한 장이면 번호와 정지 버튼을 숨깁니다. */
export const HeroSingle: Story = {
  name: "히어로 · 한 장",
  parameters: { bannerWidth: "full" },
  render: () => (
    <BannerSwiper type="hero">
      <BannerSlide background={bannerHeroBackgrounds[2]} accent="#2169EF" artwork={heroArtwork} title={heroTitle} />
    </BannerSwiper>
  ),
};

/** 광고(오퍼월): 광고 이미지를 넘기고 AD 표시와 번호를 덧씌웁니다. Figma에 정지 버튼이 없어 자동 넘김은 꺼져 있습니다. */
export const Ad: Story = {
  name: "광고 · 이미지 여러 장",
  render: () => (
    <BannerSwiper type="ad" aria-label="오퍼월 광고">
      {adSamples.map((sample) => (
        <BannerSlide key={sample.src} variant="image" {...sample} href="#" />
      ))}
    </BannerSwiper>
  ),
};

/** 광고 · 한 장이면 번호를 숨기고 AD 표시만 남깁니다. */
export const AdSingle: Story = {
  name: "광고 · 한 장",
  render: () => (
    <BannerSwiper type="ad">
      <BannerSlide variant="image" {...adSamples[0]} />
    </BannerSwiper>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5851-4735", "버튼이 있는 배너"]) };
InfoExamples.parameters = { ...InfoExamples.parameters, design: figmaDesign(["5851-4743", "안내 배너"]) };
for (const story of [HeroCode, HeroImage, HeroMixed, HeroSingle]) story.parameters = { ...story.parameters, design: figmaDesign(["6435-33629", "히어로 배너"]) };
for (const story of [Ad, AdSingle]) story.parameters = { ...story.parameters, design: figmaDesign(["6435-33628", "광고 배너"]) };
