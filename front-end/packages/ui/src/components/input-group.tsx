import type * as React from "react";
import { cn } from "../lib/utils";

export function InputGroup({ className, round, controlSize = "default", invalid, multiline, ...props }: React.ComponentProps<"div"> & {
  round?: boolean;
  controlSize?: "xs" | "small" | "default" | "large";
  invalid?: boolean;
  multiline?: boolean;
}) {
  return <div role="group" data-invalid={invalid || undefined} className={cn(
    "flex w-full min-w-0 items-center gap-2 border border-border bg-background px-2 text-sm transition-colors focus-within:border-ring focus-within:ring-(length:--focus-ring-width) focus-within:ring-(--focus-ring-color) data-invalid:border-destructive has-[:disabled]:bg-muted has-[:disabled]:opacity-50 [&_input]:min-w-0 [&_input]:flex-1 [&_input]:bg-transparent [&_input]:outline-none [&_textarea]:w-full [&_textarea]:bg-transparent [&_textarea]:outline-none [&_svg]:size-4 [&_svg]:shrink-0",
    round ? "rounded-full" : multiline ? "rounded-lg" : "rounded-sm", multiline ? "flex-col items-stretch gap-0 px-0 [&_textarea]:resize-none [&_textarea]:px-2.5 [&_textarea]:py-2 [&_textarea]:placeholder:text-muted-foreground [&>input]:px-2.5 [&>input]:py-2" : ({ xs: "h-8", small: "h-9", default: "h-10", large: "h-12" }[controlSize]), className
  )} {...props} />;
}

/** 입력창 앞뒤(inline) 또는 위아래(block) 보조 영역입니다. block 정렬은 여러 줄 InputGroup 안에서 경계선으로 구분합니다. */
export function InputGroupAddon({ className, align = "inline", divided, ...props }: React.ComponentProps<"div"> & {
  align?: "inline" | "block-start" | "block-end";
  /** block 정렬에서 입력 영역과 경계선으로 나눕니다. */
  divided?: boolean;
}) {
  return <div data-align={align} className={cn(
    "flex items-center gap-2 text-sm font-medium text-muted-foreground",
    align === "block-start" && (divided ? "w-full border-b border-border px-2.5 py-2" : "w-full px-2.5 pt-2 pb-1.5"),
    align === "block-end" && (divided ? "w-full border-t border-border px-2.5 py-2" : "w-full px-2.5 pt-1.5 pb-2"),
    className
  )} {...props} />;
}
