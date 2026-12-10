import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/utils";

type AlertProps = ComponentProps<"div"> & {
  heading?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  variant?: "default" | "destructive";
};

export function Alert({ heading, icon, action, variant = "default", children, className, ...props }: AlertProps) {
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
