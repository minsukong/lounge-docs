"use client";

import type { ReactNode } from "react";
import { Avatar as Primitive } from "@base-ui/react/avatar";
import { cn } from "../lib/utils";

export function Avatar({ name, src, size = "default", badge, imageClassName }: { name: string; src?: string; size?: "sm" | "group" | "default" | "lg"; badge?: ReactNode; imageClassName?: string }) {
  return (
    <span className="relative inline-flex align-middle">
      <Primitive.Root className={cn("inline-grid place-items-center overflow-hidden rounded-full bg-muted font-medium", { sm: "size-6 text-xs", group: "size-8 text-sm", default: "size-12 text-base", lg: "size-24 text-3xl" }[size])}>
        {src && <Primitive.Image src={src} alt={name} className={cn("size-full object-cover", imageClassName)} />}
        <Primitive.Fallback aria-label={name}>{name.slice(0, 1)}</Primitive.Fallback>
      </Primitive.Root>
      {badge && <span className="absolute end-0 bottom-0 rounded-full bg-background">{badge}</span>}
    </span>
  );
}


export function AvatarGroup({ children, remaining = 0, label }: { children: ReactNode; remaining?: number; label?: string }) {
  return (
    <div role="group" aria-label={label} className="flex items-center -space-x-2">
      {children}
      {remaining > 0 && <span className="relative grid size-8 place-items-center rounded-full border border-background bg-muted text-sm text-muted-foreground"
        aria-label={"외 " + remaining + "명"}>+{remaining}</span>}
    </div>
  );
}

