import type { ComponentProps, ReactNode } from "react";
import { Heading, type HeadingLevel } from "../lib/heading";
import { cn } from "../lib/utils";

export function Promotion({
  variant = "event",
  heading,
  description,
  media,
  actions,
  note,
  headingLevel = 3,
  children,
  className,
  ...props
}: ComponentProps<"section"> & {
  variant?: "event" | "product" | "support" | "benefit";
  heading?: ReactNode;
  description?: ReactNode;
  media?: ReactNode;
  actions?: ReactNode;
  note?: ReactNode;
  headingLevel?: HeadingLevel;
}) {
  return (
    <section
      {...props}
      data-variant={variant}
      className={cn(
        "flex w-full flex-col items-stretch gap-2 rounded-md bg-secondary p-5 text-secondary-foreground",
        variant === "event" && "min-h-[5.75rem]",
        variant === "support" && "min-h-40 gap-3",
        className,
      )}
    >
      {variant === "product" && media}
      {heading && (
        <Heading level={headingLevel} className="text-lg leading-[1.3] font-bold">{heading}</Heading>
      )}
      {description && (
        <div className="text-sm leading-normal text-muted-foreground">
          {description}
        </div>
      )}
      {variant !== "product" && media}
      {children}
      {actions && <div className="flex gap-2 [&>*]:flex-1">{actions}</div>}
      {note && <p className="text-xs text-muted-foreground">{note}</p>}
    </section>
  );
}

export function PromotionWheel({
  labels,
}: {
  labels: readonly [string, string, string, string, string, string];
}) {
  return (
    <ol
      aria-label="룰렛 항목"
      className="relative aspect-square w-full max-w-[18.75rem] rounded-full bg-contain bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${new URL("./assets/promotion-wheel.svg", import.meta.url).href})`,
      }}
    >
      {labels.map((label, i) => {
        const angle = ((i * 60 + 30) * Math.PI) / 180;
        return (
          <li
            key={i}
            className="absolute w-[24%] -translate-x-1/2 -translate-y-1/2 text-center text-sm font-medium"
            style={{
              left: 50 + 32 * Math.sin(angle) + "%",
              top: 50 - 32 * Math.cos(angle) + "%",
            }}
          >
            {label}
          </li>
        );
      })}
    </ol>
  );
}
