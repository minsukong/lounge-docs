import { type ReactNode } from "react";

export function ThumbnailCard({
  title,
  image,
  price,
  description,
  originalPrice,
  discount,
  favorite,
  actions,
}: {
  title: string;
  image: ReactNode;
  price: ReactNode;
  description?: ReactNode;
  originalPrice?: ReactNode;
  discount?: ReactNode;
  favorite?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <article className="flex min-w-0 flex-col gap-2">
      <div className="relative aspect-square overflow-hidden rounded-md bg-muted/50 [&_img]:size-full [&_img]:object-cover">
        {image}
        {favorite && <div className="absolute right-2 bottom-2">{favorite}</div>}
      </div>
      <div className="min-h-[4.125rem] text-xs leading-normal">
        {description && <p className="text-muted-foreground">{description}</p>}
        <h3 className="text-sm font-normal">{title}</h3>
        {originalPrice && (
          <del className="text-muted-foreground">{originalPrice}</del>
        )}
        <p className="mt-0.5 flex gap-1 text-base font-bold">
          {discount && <span className="text-primary">{discount}</span>}
          {price}
        </p>
      </div>
      {actions && <div className="flex gap-1 [&>*]:flex-1">{actions}</div>}
    </article>
  );
}
