import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/utils";

type AlertProps = ComponentProps<"div"> & {
  heading?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  /** info는 본문 폭을 채우는 파란 안내 박스(Figma Notice)입니다. icon을 넣지 않으면 느낌표를 보여 줍니다. */
  variant?: "default" | "destructive" | "info";
};

export function Alert({ heading, icon, action, variant = "default", children, className, ...props }: AlertProps) {
  if (variant === "info") {
    return (
      <div data-variant="info" {...props} className={cn("flex w-full items-start gap-3 rounded-sm bg-info-muted p-4 text-sm leading-normal text-foreground", className)}>
        <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full bg-info/20 text-sm leading-none font-bold text-info [&>svg]:size-4">{icon ?? "!"}</span>
        <div className="min-w-0 flex-1">
          {heading && <p className="font-bold">{heading}</p>}
          {children}
        </div>
        {action}
      </div>
    );
  }
  return (
    <div role={variant === "destructive" ? "alert" : "status"} data-variant={variant}
      className={cn("flex w-full max-w-[29rem] items-center gap-2 rounded-[0.625rem] border bg-card px-[9px] py-[7px] text-sm leading-[1.5] text-card-foreground data-[variant=destructive]:text-destructive", className)} {...props}>
      <div className="grid min-w-0 flex-1 grid-cols-[auto_minmax(0,1fr)] gap-x-2 gap-y-0.5">
        {icon && <span aria-hidden className="col-start-1 row-start-1 mt-0.5 [&>svg]:size-4">{icon}</span>}
        {heading && <div className={cn("font-medium", icon ? "col-start-2" : "col-span-2")}>{heading}</div>}
        {children && <div className={cn("font-light", icon ? "col-start-2" : "col-span-2")}>{children}</div>}
      </div>
      {action}
    </div>
  );
}
