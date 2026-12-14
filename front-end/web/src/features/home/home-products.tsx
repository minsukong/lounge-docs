"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { Button } from "@lounge/ui/button";
import { ThumbnailCard } from "@lounge/ui/card";
import { FavoriteButton } from "@lounge/ui/favorite-button";

export type HomeProduct = {
  id: string;
  name: string;
  /** 상품 사진 주소 */
  image: string;
  price: number;
  /** 가격 뒤 단위. 가격이 여러 개인 상품은 "부터" */
  priceSuffix?: "원" | "부터";
  originalPrice?: number;
  /** 할인율(%). 정가가 있을 때 함께 보여 줍니다. */
  discountRate?: number;
  /** 사진 위 혜택 배지(예: 최대 37% 할인) */
  badge?: string;
  favorite?: boolean;
  /** 카드 아래 버튼. 시안은 '사용처 + 구매하기' 또는 '구매 / 충전 하기' 하나입니다. */
  actions: { label: string; variant?: "default" | "secondary"; onClick?: () => void }[];
};

const won = new Intl.NumberFormat("ko-KR");

/**
 * 메인 상품 목록 구역(Figma Product_picks): 제목 + 2열 썸네일 상품 카드.
 * 모바일은 2열, 앱 틀 폭 640px부터 4열(Figma Tablet)입니다. 그 사이 폭에서 사진이 지나치게 커지지 않게 태블릿보다 먼저 4열로 바꿉니다.
 * 비로그인은 '더라운지 BEST 상품', 로그인은 '<이름>님께 추천하는 서비스'를 제목으로 씁니다.
 * 노출 상품과 순서는 기획 미정(IA 비고: 케이스에 따른 상품 노출 미정)이라 받은 목록을 그대로 보여 줍니다.
 */
export function HomeProducts({ heading, products, onFavoriteChange }: {
  heading: ReactNode;
  products: HomeProduct[];
  onFavoriteChange?: (id: string, favorite: boolean) => void;
}) {
  if (!products.length) return null;
  return (
    <section aria-labelledby="home-products-heading" className="grid gap-4">
      <h2 id="home-products-heading" className="text-lg leading-[1.3] font-bold">{heading}</h2>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-4 @min-[40rem]:grid-cols-4">
        {products.map((product) => (
          <li key={product.id} className="min-w-0">
            <ThumbnailCard
              title={product.name}
              image={<Image unoptimized width={162} height={162} src={product.image} alt="" />}
              badge={product.badge}
              originalPrice={product.originalPrice === undefined ? undefined : `${won.format(product.originalPrice)}원`}
              discount={product.discountRate === undefined ? undefined : `${product.discountRate}%`}
              price={<>{won.format(product.price)}<span className="font-normal">{product.priceSuffix ?? "원"}</span></>}
              favorite={
                <FavoriteButton
                  label={product.name}
                  defaultPressed={product.favorite}
                  onPressedChange={(favorite) => onFavoriteChange?.(product.id, favorite)}
                />
              }
              actions={product.actions.map((action) => (
                <Button key={action.label} size="xs" variant={action.variant} onClick={action.onClick}>
                  {action.label}
                </Button>
              ))}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
