"use client";

import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ComponentProps,
} from "react";
import { cn } from "../lib/utils";
import "./edge-fade.css";

/**
 * shadcn Carousel(Embla 기반) 구조를 그대로 따른 스와이퍼입니다.
 * 기존 스크롤 스냅 Carousel(./carousel)과 이름이 겹치지 않도록 Swiper 접두어를 씁니다.
 */
export type SwiperApi = UseEmblaCarouselType[1];
type UseSwiperParameters = Parameters<typeof useEmblaCarousel>;
export type SwiperOptions = UseSwiperParameters[0];
export type SwiperPlugin = UseSwiperParameters[1];

type SwiperProps = {
  opts?: SwiperOptions;
  plugins?: SwiperPlugin;
  orientation?: "horizontal" | "vertical";
  setApi?: (api: SwiperApi) => void;
  /** 앞뒤 슬라이드가 잘려 보이는 목록에서, 그쪽에 더 넘길 내용이 남아 있으면 끝을 흐리게 합니다(공통 가로 스크롤과 같은 모양). */
  fade?: boolean;
  /**
   * 슬라이드를 Swiper 영역 밖(본문 좌우 여백)까지 그립니다. 처음과 끝은 본문 여백에 맞춰 멈추고,
   * 넘기는 동안에는 양옆 슬라이드가 화면 끝까지 보입니다. 잘라 내는 일은 바깥 본문 틀이 맡습니다
   * (본문 여백을 가진 틀에 overflow-x-clip. hidden이면 가로로 스크롤되는 영역이 생깁니다).
   * fade와 함께 쓰면 흐림은 --bleed-inset(그 틀의 좌우 여백 값)만큼 바깥, 화면 끝에 놓입니다.
   */
  bleed?: boolean;
};

type SwiperContextValue = {
  swiperRef: UseEmblaCarouselType[0];
  api: SwiperApi;
  orientation: "horizontal" | "vertical";
  selectedIndex: number;
  slideCount: number;
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
  bleed: boolean;
};

const SwiperContext = createContext<SwiperContextValue | null>(null);

export function useSwiper() {
  const context = useContext(SwiperContext);
  if (!context) throw new Error("useSwiper는 <Swiper> 안에서만 쓸 수 있습니다.");
  return context;
}

export function Swiper({
  orientation = "horizontal",
  opts,
  setApi,
  plugins,
  fade = false,
  bleed = false,
  className,
  children,
  ...props
}: ComponentProps<"div"> & SwiperProps) {
  const [swiperRef, api] = useEmblaCarousel(
    { ...opts, axis: orientation === "horizontal" ? "x" : "y" },
    plugins,
  );
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!api) return () => {};
      api.on("reInit", onChange).on("select", onChange);
      return () => {
        api.off("reInit", onChange).off("select", onChange);
      };
    },
    [api],
  );
  // 스냅샷은 원시값 문자열로 묶어 렌더마다 같은 값이 나오게 합니다.
  const snapshot = useSyncExternalStore(
    subscribe,
    () => (api ? [api.selectedScrollSnap(), api.scrollSnapList().length, +api.canScrollPrev(), +api.canScrollNext()].join(",") : "0,0,0,0"),
    () => "0,0,0,0",
  );
  const [selectedIndex, slideCount, prev, next] = snapshot.split(",").map(Number);
  const canScrollPrev = prev === 1;
  const canScrollNext = next === 1;

  const scrollPrev = useCallback(() => api?.scrollPrev(), [api]);
  const scrollNext = useCallback(() => api?.scrollNext(), [api]);

  useEffect(() => {
    if (!api) return;
    setApi?.(api);
  }, [api, setApi]);

  return (
    <SwiperContext.Provider
      value={{ swiperRef, api, orientation, selectedIndex, slideCount, scrollPrev, scrollNext, canScrollPrev, canScrollNext, bleed }}
    >
      <div
        {...props}
        data-slot="swiper"
        role="region"
        aria-roledescription="carousel"
        onKeyDownCapture={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            scrollPrev();
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            scrollNext();
          }
          props.onKeyDownCapture?.(event);
        }}
        data-edge-fade-start={fade && canScrollPrev ? "" : undefined}
        data-edge-fade-end={fade && canScrollNext ? "" : undefined}
        data-bleed={bleed ? "" : undefined}
        className={cn("relative select-none", fade && "lounge-edge-fade", className)}
      >
        {children}
      </div>
    </SwiperContext.Provider>
  );
}

export function SwiperContent({ className, ...props }: ComponentProps<"div">) {
  const { swiperRef, orientation, bleed } = useSwiper();
  return (
    <div ref={swiperRef} data-slot="swiper-content" data-bleed={bleed ? "" : undefined} className={bleed ? "min-w-0 overflow-visible" : "overflow-hidden"}>
      <div
        {...props}
        className={cn("flex", orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col", className)}
      />
    </div>
  );
}

export function SwiperSlide({ className, ...props }: ComponentProps<"div">) {
  const { orientation } = useSwiper();
  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="swiper-slide"
      {...props}
      className={cn("min-w-0 shrink-0 grow-0 basis-full", orientation === "horizontal" ? "pl-4" : "pt-4", className)}
    />
  );
}
