import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/utils";

type BannerProps = ComponentProps<"aside"> & {
  variant?: "actions" | "info";
  heading?: ReactNode;
  artwork?: ReactNode;
  actions?: ReactNode;
  indicator?: ReactNode;
};

export function Banner({
  variant = "info",
  heading,
  artwork,
  actions,
  indicator,
  children,
  className,
  ...props
}: BannerProps) {
  const centered = variant === "actions";
  return (
    <aside
      {...props}
      className={cn(
        "relative w-full rounded-md bg-muted/50 text-foreground",
        centered
          ? "flex min-h-[12.875rem] flex-col items-center justify-center gap-2 border border-border p-5 text-center"
          : "flex min-h-[5.25rem] items-center justify-between gap-3 px-6 py-4",
        className,
      )}
    >
      {centered && artwork}
      <div className={cn("min-w-0", centered ? "w-full" : "flex-1")}>
        {heading && (
          <h3 className="text-base leading-normal font-bold">{heading}</h3>
        )}
        <div
          className={
            centered
              ? "text-base leading-normal"
              : "text-xs leading-normal text-muted-foreground"
          }
        >
          {children}
        </div>
      </div>
      {!centered && artwork}
      {actions && (
        <div className="mt-2 flex w-full gap-2 [&>*]:flex-1">{actions}</div>
      )}
      {indicator && (
        <div className="absolute right-2 bottom-2">{indicator}</div>
      )}
    </aside>
  );
}

export function BannerArtwork({
  kind,
}: {
  kind: "affiliate" | "points" | "location";
}) {
  const images = {
    affiliate: new URL("./assets/affiliate.png", import.meta.url).href,
    points: new URL("./assets/banner-points.png", import.meta.url).href,
    location: new URL("./assets/banner-location.png", import.meta.url).href,
  };
  return (
    <span aria-hidden className="block size-14 shrink-0 bg-contain bg-center bg-no-repeat"
      style={{ backgroundImage: `url("${images[kind]}")` }}
    />
  );
}
