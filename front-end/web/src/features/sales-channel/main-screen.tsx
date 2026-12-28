import type { ReactNode } from "react";
import { BannerSlide, BannerSwiper, type BannerSlideProps } from "@lounge/ui/banner";
import { Button } from "@lounge/ui/button";
import { LoungeIcon } from "@lounge/ui/icon";
import { ProductDisplay, type ProductDisplayProps } from "@lounge/ui/product-display";
import { SalesChannelHeader } from "@lounge/ui/sales-channel-header";
import { cn } from "@lounge/ui/utils";
import { AppLayout } from "../../components/layout/app-layout";
import { SalesFooter, type SalesFooterProps } from "./sales-footer";
import { SalesCartButton } from "./sales-layout";

export type SalesMainItem =
  | { type: "product"; id: string; product: Omit<ProductDisplayProps, "variant" | "appearance" | "headingLevel"> }
  | { type: "banner"; id: string; banner: ReactNode };

export type SalesMainScreenProps = {
  heroBanners?: BannerSlideProps[];
  /** 운영에서 정하는 제목. 강조는 primary 색 span으로 넣습니다. */
  heading: ReactNode;
  /** 상품 배치: hero 큰 카드 · list 가로형 · grid 두 줄 */
  layout: "hero" | "list" | "grid";
  /** 바탕: gray는 회색 바탕 + 흰 카드, white는 흰 바탕 */
  surface?: "gray" | "white";
  items: SalesMainItem[];
  /** 담은 상품 수. 상품이 하나뿐인 채널은 넣지 않아 가방 버튼을 숨깁니다. */
  cartCount?: number;
  footer: SalesFooterProps;
  onCart?: () => void;
  onMenu?: () => void;
  className?: string;
};

/**
 * 판매채널 메인(SC-MAI-A000000). 배치 3종 × 바탕 2종과 상품·배너 순서는 채널마다 운영에서 정합니다.
 * grid에서 배너는 두 칸을 모두 차지합니다.
 */
export function SalesMainScreen({ heroBanners = [], heading, layout, surface = "gray", items, cartCount, footer, onCart, onMenu, className }: SalesMainScreenProps) {
  const card = surface === "gray" || layout === "list";
  return (
    <AppLayout
      className={className}
      header={(
        <SalesChannelHeader title="THE LOUNGE" variant="main" action={(
          <>
            {cartCount !== undefined && <SalesCartButton count={cartCount} onClick={onCart} />}
            <Button variant="ghost" size="icon-sm" aria-label="더보기" onClick={onMenu}><LoungeIcon name="ellipsis-vertical" className="size-6" /></Button>
          </>
        )} />
      )}
    >
      <div className={cn("pb-12", surface === "gray" && "bg-sidebar")}>
        {heroBanners.length > 0 && <BannerSwiper aria-label="주요 안내">{heroBanners.map((banner, index) => <BannerSlide key={index} {...banner} />)}</BannerSwiper>}
        <h2 className="px-(--fluid-gutter) py-9 text-center text-xl leading-[1.3] font-bold break-keep">{heading}</h2>
        <ul className={cn("grid gap-y-9 px-(--fluid-gutter)", layout === "grid" ? cn("grid-cols-2 @min-[40rem]:grid-cols-3", card ? "gap-x-2" : "gap-x-3") : layout === "hero" && "@min-[40rem]:grid-cols-2 @min-[40rem]:gap-x-4")}>
          {items.map((item) => {
            if (item.type === "banner") return <li key={item.id} className="col-span-full">{item.banner}</li>;
            return <li key={item.id} className="min-w-0"><ProductDisplay {...item.product} variant={layout} appearance={card ? "card" : "plain"} className="h-full" /></li>;
          })}
        </ul>
      </div>
      <SalesFooter {...footer} />
    </AppLayout>
  );
}
