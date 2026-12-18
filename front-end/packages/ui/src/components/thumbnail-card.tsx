import { type ReactNode } from "react";
import { Heading, type HeadingLevel } from "../lib/heading";

/**
 * 썸네일 상품 카드(Figma Card · Thumbnail Card). 정사각 사진 + 상품명·가격 + 버튼.
 * 사진 오른쪽 위에 혜택 배지(badge), 오른쪽 아래에 찜 버튼(favorite)을 올립니다.
 */
export function ThumbnailCard({
  title,
  image,
  price,
  description,
  badge,
  originalPrice,
  discount,
  favorite,
  actions,
  headingLevel = 3,
}: {
  title: string;
  image: ReactNode;
  /** 가격. 숫자는 굵게, 단위(원·부터)는 보통 굵기로 넣습니다. 예: <>35,000<span className="font-normal">부터</span></> */
  price: ReactNode;
  /** 상품명 위 보조 설명 */
  description?: ReactNode;
  /** 사진 오른쪽 위 혜택 배지(예: 최대 37% 할인) */
  badge?: ReactNode;
  originalPrice?: ReactNode;
  discount?: ReactNode;
  /** 사진 오른쪽 아래에 올릴 찜 버튼(FavoriteButton) */
  favorite?: ReactNode;
  actions?: ReactNode;
  headingLevel?: HeadingLevel;
}) {
  return (
    <article className="flex min-w-0 flex-col gap-2">
      <div className="relative aspect-square overflow-hidden rounded-md bg-muted/50 [&_img]:size-full [&_img]:object-cover">
        {image}
        {badge && (
          <span className="absolute top-2 right-2 inline-flex h-[1.375rem] items-center rounded-sm bg-[#a98a62] px-2 text-[0.6875rem] leading-normal font-medium text-white">
            {/* 글꼴 줄 높이(OS마다 다름) 대신 대문자 높이~기준선으로 잘라 가운데 맞춤합니다. Windows에서 글자가 위로 뜨던 문제 */}
            <span className="[text-box:trim-both_cap_alphabetic]">{badge}</span>
          </span>
        )}
        {favorite && <div className="absolute right-2 bottom-2 flex">{favorite}</div>}
      </div>
      <div className="flex min-h-[4.125rem] flex-col text-xs leading-normal">
        {description && <p className="text-muted-foreground">{description}</p>}
        <Heading level={headingLevel} className="text-sm leading-normal font-normal">{title}</Heading>
        {originalPrice && (
          <del className="text-muted-foreground">{originalPrice}</del>
        )}
        <p className="flex gap-1 text-base font-bold">
          {discount && <span className="text-destructive">{discount}</span>}
          <span>{price}</span>
        </p>
      </div>
      {actions && <div className="flex gap-1 [&>*]:flex-1">{actions}</div>}
    </article>
  );
}
