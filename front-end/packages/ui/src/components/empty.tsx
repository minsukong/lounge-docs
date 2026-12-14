import type * as React from "react";
import { Heading, type HeadingLevel } from "../lib/heading";
import { cn } from "../lib/utils";

export function Empty({ className, variant = "outline", ...props }: React.ComponentProps<"section"> & {
  variant?: "default" | "outline" | "muted";
}) {
  return <section data-variant={variant} className={cn("group/empty flex w-full flex-col items-center justify-center gap-4 rounded-xl p-6 text-center", variant === "outline" && "border border-dashed", variant === "muted" && "bg-muted", className)} {...props} />;
}

export function EmptyHeader({ icon, iconVariant = "icon", title, headingLevel = 3, children }: {
  icon?: React.ReactNode;
  /** icon은 배경 상자 안의 아이콘, default는 아바타처럼 그대로 보여 줄 요소입니다. */
  iconVariant?: "icon" | "default";
  title: React.ReactNode;
  headingLevel?: HeadingLevel;
  children?: React.ReactNode;
}) {
  return (
    <div className="grid w-full max-w-sm justify-items-center gap-2 text-sm leading-normal">
      {icon && (iconVariant === "icon"
        ? <span className="grid size-8 place-items-center rounded-lg bg-muted group-data-[variant=muted]/empty:bg-background [&_svg]:size-4">{icon}</span>
        : <span className="mb-1 flex">{icon}</span>)}
      <Heading level={headingLevel} className="font-semibold">{title}</Heading>
      {children && <div className="text-muted-foreground">{children}</div>}
    </div>
  );
}
