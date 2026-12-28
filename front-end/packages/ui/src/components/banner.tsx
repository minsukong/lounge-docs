"use client";

import Autoplay from "embla-carousel-autoplay";
import {
  Children,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Heading, type HeadingLevel } from "../lib/heading";
import { useBackgroundHeld } from "../lib/layer-state";
import { cn } from "../lib/utils";
import { Indicator } from "./indicator";
import { Swiper, SwiperContent, SwiperSlide, useSwiper } from "./swiper";

/*
 * 배너 글자·여백 기준: 모바일(375px) 값에서 태블릿(768px) 값까지 화면 폭에 따라 부드럽게 커집니다(fluid.css).
 * 태블릿 값은 모바일의 약 1.5배(Figma Tablet 7213-26768).
 * - 메인 타이틀(CTA 본문): 16px → 24px, 안내 배너 제목 18px → 24px, 히어로 문구 22px → 32px
 * - 서브(설명 문구): 12px → 18px
 * - 그림 56px → 84px, 안내 배너 안쪽 여백 24·16px → 36·24px, 높이 84px → 132px
 */
type BannerProps = ComponentProps<"aside"> & {
  variant?: "actions" | "info";
  heading?: ReactNode;
  headingLevel?: HeadingLevel;
  artwork?: ReactNode;
  actions?: ReactNode;
  /** 배경색(운영 콘텐츠 값). 없으면 기본 회색. bannerInfoBackgrounds 예시 참고. */
  background?: string;
};

export function Banner({
  variant = "info",
  heading,
  headingLevel = 3,
  artwork,
  actions,
  background,
  children,
  className,
  style,
  ...props
}: BannerProps) {
  const centered = variant === "actions";
  return (
    <aside
      {...props}
      style={background ? { backgroundColor: background, ...style } : style}
      className={cn(
        "relative w-full rounded-md bg-muted/50 text-foreground",
        centered
          ? "flex min-h-[12.875rem] flex-col items-center justify-center gap-2 border border-transparent p-(--fluid-banner-cta-pad) text-center @min-[48rem]:gap-3"
          : "flex min-h-(--fluid-banner-min-h) items-center justify-between gap-3 px-(--fluid-banner-pad-x) py-(--fluid-banner-pad-y) @min-[48rem]:gap-5",
        className,
      )}
    >
      {centered && artwork}
      <div className={cn("min-w-0", centered ? "w-full" : "flex-1")}>
        {heading && (
          <Heading level={headingLevel} className={cn("leading-normal font-bold", centered ? "text-(length:--fluid-banner-title)" : "text-(length:--fluid-banner-info-title)")}>{heading}</Heading>
        )}
        <div
          className={
            centered
              ? "text-(length:--fluid-banner-title) leading-normal"
              : "text-(length:--fluid-banner-sub) leading-normal text-muted-foreground @min-[48rem]:mt-1"
          }
        >
          {children}
        </div>
      </div>
      {!centered && artwork}
      {actions && (
        <div className="mt-2 flex w-full gap-2 [&>*]:flex-1">{actions}</div>
      )}
    </aside>
  );
}

export function BannerArtwork({
  kind,
}: {
  kind: "affiliate" | "points" | "location" | "kakaopay";
}) {
  const images = {
    affiliate: new URL("./assets/affiliate.png", import.meta.url).href,
    points: new URL("./assets/banner-points.png", import.meta.url).href,
    location: new URL("./assets/banner-location.png", import.meta.url).href,
    kakaopay: new URL("./assets/banner-kakaopay.png", import.meta.url).href,
  };
  return (
    <span aria-hidden className={cn("block h-(--fluid-banner-art) shrink-0 bg-contain bg-center bg-no-repeat", kind === "kakaopay" ? "aspect-[4/3]" : "aspect-square")}
      style={{ backgroundImage: `url("${images[kind]}")` }}
    />
  );
}

/* ------------------------------------------------------------------ */
/* 넘기는 배너(BannerSwiper): 히어로 배너와 광고 배너                     */
/* ------------------------------------------------------------------ */

/** Figma 히어로 배너(Banner_hero)에 쓰인 배경색 예시입니다. 배너마다 운영에서 정하는 콘텐츠 색입니다. */
export const bannerHeroBackgrounds = ["#DDD9ED", "#E4D3D1", "#D8E4F3", "#D2DECA", "#DCE0E4"] as const;

/** Figma 라운지 위치 배너에 쓰인 배경색 예시입니다. 운영에서 정하는 콘텐츠 색입니다. */
export const bannerInfoBackgrounds = ["#F4F5F7", "#FDEFEC", "#FFF3DB", "#EAF6EC", "#F0FDFA"] as const;

type BannerSwiperType = "hero" | "ad" | "info";
const BannerSwiperContext = createContext<BannerSwiperType>("hero");

type BannerSwiperProps = Omit<ComponentProps<"div">, "children"> & {
  /** hero: 메인 상단 히어로 배너(Figma Banner_hero). ad: 오퍼월 등 광고 배너(Figma Banner_ad). info: 안내 배너(Figma Info Banner, 슬라이드는 <Banner variant="info">). */
  type?: BannerSwiperType;
  /** BannerSlide 목록 */
  children: ReactNode;
  /** 자동 넘김과 정지 버튼. 기본값은 hero·info는 켜짐, ad는 꺼짐(Figma에 정지 버튼이 없음). */
  autoplay?: boolean;
  /** 자동 넘김 간격(ms). 기획 확정 전 기본값 4초. */
  autoplayDelay?: number;
};

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(reducedMotionQuery).matches, () => false);
}

/**
 * 좌우로 넘기는 배너. shadcn Carousel과 같은 Embla 기반 Swiper를 씁니다.
 * - hero: 꽉 찬 폭, 높이 160px, 오른쪽 아래 번호 + 정지 버튼
 * - ad: 둥근 모서리, 336:180 비율, 오른쪽 위 AD 표시 + 오른쪽 아래 번호
 * - info: 안내 배너(Banner variant="info")를 넘김, 오른쪽 아래 작은 번호(20px) + 정지 버튼
 */
export function BannerSwiper({ type = "hero", children, autoplay = type !== "ad", autoplayDelay = 4000, className, ...props }: BannerSwiperProps) {
  const reducedMotion = usePrefersReducedMotion();
  const count = Children.count(children);
  const plugins = useMemo(
    () => (autoplay && count > 1 ? [Autoplay({ delay: autoplayDelay, playOnInit: !reducedMotion, stopOnInteraction: false })] : []),
    [autoplay, autoplayDelay, count, reducedMotion],
  );
  return (
    <BannerSwiperContext.Provider value={type}>
      <Swiper
        {...props}
        aria-label={props["aria-label"] ?? (type === "ad" ? "광고" : "배너")}
        opts={{ loop: count > 1, duration: reducedMotion ? 1 : 25 }}
        plugins={plugins}
        className={cn("w-full overflow-hidden", type !== "hero" && "rounded-md", className)}
      >
        <SwiperContent className="ml-0">
          {Children.map(children, (child, index) => (
            <SwiperSlide className="pl-0" aria-label={`${index + 1} / ${count}`}>
              {child}
            </SwiperSlide>
          ))}
        </SwiperContent>
        {type === "ad" && (
          <span
            aria-hidden
            className="pointer-events-none absolute top-3 right-3 inline-flex h-[0.9375rem] items-center rounded-sm border border-muted-foreground bg-white px-[0.1875rem] pb-px text-[0.625rem] leading-none font-bold text-muted-foreground"
          >
            AD
          </span>
        )}
        {count > 1 && <BannerSwiperControls type={type} showToggle={autoplay} />}
      </Swiper>
    </BannerSwiperContext.Provider>
  );
}

function BannerSwiperControls({ type, showToggle }: { type: BannerSwiperType; showToggle: boolean }) {
  const { api, selectedIndex, slideCount } = useSwiper();
  // 버튼은 사용자가 고른 재생/정지 상태를 보여 줍니다. 끌어서 넘기는 동안 잠깐 멈추는 것은 반영하지 않습니다.
  const [paused, setPaused] = useState<boolean | null>(null);
  const autoplay = api?.plugins().autoplay;
  const playing = paused === null ? Boolean(autoplay?.options.playOnInit) : !paused;
  // 모달류가 떠 있는 동안에는 버튼 표시는 그대로 두고 넘김만 멈췄다가, 닫히면 이어서 넘깁니다.
  const held = useBackgroundHeld();
  const running = playing && !held;
  useEffect(() => {
    if (!api || !autoplay) return;
    if (running) {
      autoplay.play();
      return;
    }
    autoplay.stop();
    // 끌기를 마치거나 포커스가 빠지거나 탭으로 돌아오면 플러그인이 자동 넘김을 다시 켜므로, 켜지는 즉시 다시 멈춥니다.
    let active = true;
    const keepStopped = () => queueMicrotask(() => {
      if (active) autoplay.stop();
    });
    api.on("autoplay:timerset", keepStopped);
    return () => {
      active = false;
      api.off("autoplay:timerset", keepStopped);
    };
  }, [api, autoplay, running]);
  const toggle = () => setPaused(playing);
  const position = { hero: "right-3 bottom-3", ad: "right-[0.6875rem] bottom-3", info: "right-2 bottom-2" }[type];
  return (
    <Indicator
      className={cn("absolute", position)}
      size={type === "info" ? "sm" : "md"}
      current={selectedIndex + 1}
      total={slideCount || 1}
      playing={playing}
      onTogglePlayback={showToggle && autoplay ? toggle : undefined}
    />
  );
}

type BannerSlideBase = { href?: string; className?: string };

type BannerCodeSlide = BannerSlideBase & {
  variant?: "code";
  /** 배경색(운영 콘텐츠 값). bannerHeroBackgrounds 예시 또는 임의 색. */
  background: string;
  /** 제목(Pretendard). 굵게는 <b>, 강조색은 BannerHighlight로 감쌉니다. */
  title: ReactNode;
  /** 오른쪽 그림 이미지 주소 */
  artwork?: string;
  /** 강조 글자색(운영 콘텐츠 값). 없으면 primary 토큰. */
  accent?: string;
  /** 기본 글자색(운영 콘텐츠 값). 배경이 밝은 콘텐츠 색이라 다크 모드에서도 바뀌지 않습니다. */
  foreground?: string;
};

type BannerImageSlide = BannerSlideBase & {
  variant: "image";
  /** 배너 전체 이미지(글자 포함). 디자인 글꼴(Gmarket Sans 등)이 필요한 배너는 이 방식으로 넣습니다. */
  src: string;
  /** 앱 틀 폭 640px 이상에서 쓸 이미지. 광고 배너는 비율이 달라(336:180 → 688:270) 따로 받으면 잘리지 않습니다. 없으면 src. */
  tabletSrc?: string;
  /** 이미지 속 문구를 그대로 옮긴 대체 텍스트. 광고 배너에서는 "광고," 접두어가 붙어 읽힙니다. */
  alt: string;
  /** 이미지 바깥(넓은 화면 등)을 채울 색. 이미지 배경색과 맞춥니다. */
  background?: string;
};

export type BannerSlideProps = BannerCodeSlide | BannerImageSlide;

/** BannerSwiper 안의 슬라이드: 코드형(배경색+글자+그림) 또는 이미지형(배너 전체 이미지). */
export function BannerSlide(props: BannerSlideProps) {
  const type = useContext(BannerSwiperContext);
  // 히어로 높이는 160px → 240px(Figma Tablet)로 폭에 따라 커집니다. 광고는 앱 틀 폭 640px부터 태블릿 비율 688:270과 tabletSrc를 씁니다.
  const frame = type === "ad" ? "aspect-[336/180] @min-[40rem]:aspect-[688/270]" : "h-(--fluid-banner-hero-h)";
  const body =
    props.variant === "image" ? (
      <span
        role="img"
        aria-label={type === "ad" ? `광고, ${props.alt}` : props.alt}
        className={cn(
          "block w-full bg-center bg-no-repeat [background-image:var(--banner-src)] @min-[40rem]:[background-image:var(--banner-src-md,var(--banner-src))]",
          frame,
          type === "ad" ? "bg-cover" : "bg-contain",
          props.className,
        )}
        style={
          {
            "--banner-src": `url("${props.src}")`,
            "--banner-src-md": props.tabletSrc ? `url("${props.tabletSrc}")` : undefined,
            backgroundColor: props.background,
          } as CSSProperties
        }
      />
    ) : (
      <div
        className={cn("relative w-full overflow-hidden", frame, props.className)}
        style={{ backgroundColor: props.background, color: props.foreground ?? "#131920", "--banner-accent": props.accent } as CSSProperties}
      >
        <p className="absolute top-1/2 left-(--fluid-banner-hero-left) z-10 -translate-y-1/2 text-(length:--fluid-banner-hero-title) leading-[1.2] tracking-[-0.02em] [&_b]:font-bold">
          {props.title}
        </p>
        {props.artwork && (
          <span
            aria-hidden
            className="absolute top-[0.3125rem] right-(--fluid-banner-hero-art-right) aspect-[150/140] w-[min(var(--fluid-banner-hero-art),calc(100%-13.5rem))] bg-contain bg-center bg-no-repeat @min-[48rem]:top-2"
            style={{ backgroundImage: `url("${props.artwork}")` }}
          />
        )}
      </div>
    );
  return props.href ? (
    <a href={props.href} draggable={false} className="block outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset">
      {body}
    </a>
  ) : (
    body
  );
}

/** 코드형 슬라이드 제목 안의 강조 글자(굵게 + 강조색). */
export function BannerHighlight({ className, ...props }: ComponentProps<"b">) {
  return <b {...props} className={cn("font-bold text-[var(--banner-accent,var(--primary))]", className)} />;
}
