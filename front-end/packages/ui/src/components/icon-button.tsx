"use client";

import { Button } from "./button";
import { cn } from "../lib/utils";

const sizes = { xs: "icon-xs", sm: "icon-sm", default: "icon", lg: "icon-lg" } as const;

export function IconButton({ label, size = "default", round, className, children, ...props }: Omit<React.ComponentProps<typeof Button>, "size"> & {
  label: string;
  size?: keyof typeof sizes;
  round?: boolean;
}) {
  return <Button {...props} size={sizes[size]} className={cn(round && "rounded-full", className)} aria-label={label}>{children}</Button>;
}
