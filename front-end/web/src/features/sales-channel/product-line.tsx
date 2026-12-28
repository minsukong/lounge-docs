import type { ReactNode } from "react";
import { ProductPrice } from "@lounge/ui/product-display";
import { cn } from "@lounge/ui/utils";

export type SalesProduct = {
  id: string;
  name: string;
  image: string;
  /** 사진이 아니라 배경 없는 그림(리무진, eSIM)이면 자르지 않습니다. */
  artwork?: boolean;
  price: number;
  originalPrice?: number;
  discount?: string;
  /** 빨간 안내 한 줄: "구매수량이 제한된 상품" */
  notice?: string;
};

/** 85px 상품 사진. overlay는 사진 위 상태 표시(미사용·사용)입니다. */
export function ProductThumb({ src, artwork = false, overlay }: { src: string; artwork?: boolean; overlay?: ReactNode }) {
  return (
    <span aria-hidden={overlay ? undefined : true} className={cn("relative grid size-21.25 shrink-0 place-items-center overflow-hidden rounded-sm bg-center bg-no-repeat", artwork ? "bg-contain" : "bg-cover")} style={{ backgroundImage: `url("${src}")` }}>
      {overlay && <><span aria-hidden className="absolute inset-0 bg-black/60" /><span className="relative">{overlay}</span></>}
    </span>
  );
}

/** 장바구니·주문서의 상품 한 줄(사진 + 이름 + 가격) */
export function ProductLine({ product, headingLevel = 3 }: { product: SalesProduct; headingLevel?: 2 | 3 }) {
  const Heading = `h${headingLevel}` as const;
  return (
    <div className="flex min-w-0 flex-1 gap-3">
      <ProductThumb src={product.image} artwork={product.artwork} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Heading className="text-base leading-normal break-keep">{product.name}</Heading>
        <ProductPrice className="mt-auto" price={product.price} originalPrice={product.originalPrice} discount={product.discount} />
        {product.notice && <p className="text-xs leading-normal text-destructive">※ {product.notice}</p>}
      </div>
    </div>
  );
}
