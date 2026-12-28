import type * as React from "react";
import { Heading, type HeadingLevel } from "../lib/heading";
import { cn } from "../lib/utils";

export function Empty({ className, variant = "outline", ...props }: React.ComponentProps<"section"> & {
  variant?: "default" | "outline" | "muted";
}) {
  return <section data-variant={variant} className={cn("group/empty flex w-full flex-col items-center justify-center gap-4 rounded-xl p-6 text-center", variant === "outline" && "border border-dashed", variant === "muted" && "bg-muted", className)} {...props} />;
}

export function EmptyHeader({ icon, iconVariant = "icon", size = "default", title, headingLevel = 3, children }: {
  icon?: React.ReactNode;
  /** icon은 배경 상자 안의 아이콘, default는 아바타처럼 그대로 보여 줄 요소입니다. */
  iconVariant?: "icon" | "default";
  /** page는 화면 전체가 빈 상태·결과 안내일 때의 큰 크기입니다(48px 둥근 아이콘, 18px 제목, 16px 설명). */
  size?: "default" | "page";
  title: React.ReactNode;
  headingLevel?: HeadingLevel;
  children?: React.ReactNode;
}) {
  if (size === "page") {
    return (
      <div className="grid w-full max-w-sm justify-items-center leading-normal">
        {icon && (iconVariant === "icon"
          ? <span className="mb-4 grid size-12 place-items-center rounded-full bg-primary-hover text-primary [&_svg]:size-6">{icon}</span>
          : <span className="mb-4 flex">{icon}</span>)}
        <Heading level={headingLevel} className="text-lg font-bold">{title}</Heading>
        {children && <div className="mt-1 text-base whitespace-pre-line text-bottom-menu-foreground">{children}</div>}
      </div>
    );
  }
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
