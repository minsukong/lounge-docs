import type { ReactNode } from "react";
import { Heading, type HeadingLevel } from "../lib/heading";
import { cn } from "../lib/utils";

export type ProductDisplayProps = {
  variant?: "list" | "hero" | "grid";
  name: string;
  subtitle?: string;
  image?: ReactNode;
  price: number;
  originalPrice?: number;
  discount?: string;
  action?: ReactNode;
  className?: string;
  headingLevel?: HeadingLevel;
};

const won = new Intl.NumberFormat("ko-KR");

export function ProductDisplay({
  variant = "list",
  name,
  subtitle,
  image,
  price,
  originalPrice,
  discount,
  action,
  className,
  headingLevel = 3,
}: ProductDisplayProps) {
  const list = variant === "list";
  return (
    <article
      data-variant={variant}
      className={cn(
        "flex w-full min-w-0 gap-3 text-foreground",
        list ? "items-start" : "flex-col",
        className,
      )}
    >
      {image && (
        <div
          className={cn(
            "shrink-0 overflow-hidden rounded-lg [&_img]:block [&_img]:size-full [&_img]:object-cover",
            list
              ? "aspect-[149/130] w-[41%] max-w-[9.3125rem]"
              : variant === "hero"
                ? "aspect-[363/197] w-full"
                : "aspect-[166.5/130] w-full",
          )}
        >
          {image}
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {subtitle && (
          <p className="text-xs leading-normal text-muted-foreground">
            {subtitle}
          </p>
        )}
        <Heading level={headingLevel} className="text-lg leading-[1.3] font-bold">{name}</Heading>
        <div className="flex flex-col items-end gap-1">
          {originalPrice !== undefined && (
            <del className="text-sm text-muted-foreground">
              {won.format(originalPrice)}원
            </del>
          )}
          <p className="flex flex-wrap justify-end gap-x-2 text-lg leading-[1.3]">
            {discount && <span className="text-primary">{discount}</span>}
            <strong>{won.format(price)}원</strong>
          </p>
          {action}
        </div>
      </div>
    </article>
  );
}
