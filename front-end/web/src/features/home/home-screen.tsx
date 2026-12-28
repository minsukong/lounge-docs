"use client";

import type { ComponentProps } from "react";
import { Banner, BannerArtwork, BannerSlide, BannerSwiper, type BannerSlideProps } from "@lounge/ui/banner";
import { InfoMenu } from "@lounge/ui/info-menu";
import { Personalization } from "@lounge/ui/personalization";
import { ServiceMenu, type ServiceItem } from "@lounge/ui/service-menu";
import { BottomMenu } from "@lounge/ui/bottom-menu";
import { AppLayout } from "../../components/layout/app-layout";
import { MainHeader } from "../../components/layout/main-header";
import { QuickMenu } from "../../components/layout/quick-menu";
import { HomeProducts, type HomeProduct } from "./home-products";

/** 안내 배너 한 장(포인트·라운지 위치). 그림은 공통 BannerArtwork 종류에서 고릅니다. */
export type HomeInfoBanner = {
  heading: string;
  text: string;
  artwork: "points" | "location";
  href?: string;
  /** 배경색(운영 콘텐츠 값) */
  background?: string;
};

type PersonalizationProps = Omit<ComponentProps<typeof Personalization>, "headingLevel">;

export type HomeScreenProps = {
  /** 로그인 회원. 없으면 비로그인 배치(서비스 메뉴 → 제휴카드 안내 → BEST 상품) */
  member?: { name: string };
  heroBanners: BannerSlideProps[];
  services: ServiceItem[];
  /** 내 카드·eSIM·항공편. 비로그인은 카드 등록 안내만 보이도록 onAddJourney 없이 넘깁니다. */
  personalization: PersonalizationProps;
  products: HomeProduct[];
  onFavoriteChange?: (id: string, favorite: boolean) => void;
  pointBanners: HomeInfoBanner[];
  adBanners: { src: string; tabletSrc?: string; alt: string; href?: string }[];
  infoMenu: ComponentProps<typeof InfoMenu>["items"];
  locationBanners: HomeInfoBanner[];
};

function InfoBanners({ label, banners }: { label: string; banners: HomeInfoBanner[] }) {
  if (!banners.length) return null;
  return (
    <BannerSwiper type="info" aria-label={label}>
      {banners.map((banner) => (
        <Banner key={banner.heading} variant="info" heading={banner.heading} headingLevel={2} background={banner.background} artwork={<BannerArtwork kind={banner.artwork} />}>
          {banner.text}
        </Banner>
      ))}
    </BannerSwiper>
  );
}

/** 앱과 Storybook이 함께 쓰는 메인 화면(FO-MAI-A010000). */
export function HomeScreen({ className, ...props }: HomeScreenProps & { className?: string }) {
  return (
    <AppLayout
      className={className}
      header={<MainHeader currentMenu="#home" signedIn={Boolean(props.member)} ticketCount={props.member ? 1 : 0} unread />}
      footer={<BottomMenu items={[
        { label: "홈", href: "#home", kind: "home", current: true },
        { label: "사용처 탐색", href: "#locations", kind: "locations" },
        { label: "이용권 구매", href: "#ticket", kind: "ticket" },
        { label: "마이", href: "#account", kind: "account" },
        { label: "전체 메뉴", href: "#more", kind: "more" },
      ]} />}
      floating={<QuickMenu />}
    >
      <HomeBody {...props} />
    </AppLayout>
  );
}

/**
 * 메인(홈) 본문.
 * 히어로 배너는 화면 폭을 채우고, 나머지 구역은 좌우 20px 여백 안에서 36px 간격으로 쌓습니다.
 * 로그인하면 개인화(내 카드·eSIM·항공편)가 서비스 메뉴보다 위로 올라갑니다.
 */
function HomeBody({
  member,
  heroBanners,
  services,
  personalization,
  products,
  onFavoriteChange,
  pointBanners,
  adBanners,
  infoMenu,
  locationBanners,
}: HomeScreenProps) {
  const serviceMenu = <ServiceMenu items={services} className="p-0" />;
  const myTravel = <Personalization {...personalization} headingLevel={2} />;
  return (
    <div className="flex flex-col">
      {heroBanners.length > 0 && (
        <BannerSwiper type="hero" aria-label="이벤트 배너">
          {heroBanners.map((slide, index) => (
            <BannerSlide key={index} {...slide} />
          ))}
        </BannerSwiper>
      )}
      {/* 아래 여백은 화면 틀(AppLayout)이 플로팅 버튼 기준으로 둡니다. 좌우 여백은 화면 폭에 따라 20px → 40px(Figma Tablet)로 넓어집니다(@lounge/ui fluid.css). 내 카드처럼 여백 밖까지 그리는 넘기기 목록은 이 틀의 가로 overflow-x-clip이 화면 끝에서 잘라 내고, 흐림은 --bleed-inset(좌우 여백)만큼 바깥 화면 끝에 놓입니다. */}
      <div className="flex flex-col gap-9 overflow-x-clip px-(--fluid-gutter) pt-5 [--bleed-inset:var(--fluid-gutter)]">
        {member ? <>{myTravel}{serviceMenu}</> : <>{serviceMenu}{myTravel}</>}
        <HomeProducts
          heading={member ? <><span className="text-primary">{member.name}</span>님께 추천하는 서비스</> : "더라운지 BEST 상품"}
          products={products}
          onFavoriteChange={onFavoriteChange}
        />
        <InfoBanners label="포인트 안내" banners={pointBanners} />
        {adBanners.length > 0 && (
          <BannerSwiper type="ad" aria-label="오퍼월 광고">
            {adBanners.map((ad) => (
              <BannerSlide key={ad.src} variant="image" {...ad} />
            ))}
          </BannerSwiper>
        )}
        <InfoMenu items={infoMenu} />
        <InfoBanners label="라운지 위치 안내" banners={locationBanners} />
      </div>
    </div>
  );
}
