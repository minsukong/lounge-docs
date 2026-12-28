"use client";

import { useId } from "react";
import { Switch as Primitive } from "@base-ui/react/switch";
import { cn } from "../lib/utils";

type SwitchProps = Pick<Primitive.Root.Props, "disabled" | "checked" | "defaultChecked" | "name"> & {
  label: string;
  /** 이름을 줄(ItemRow)에서 따로 보여 줄 때 숨기고 스크린 리더에만 읽힙니다. */
  hideLabel?: boolean;
  description?: string;
  size?: "default" | "small";
  invalid?: boolean;
  onChange?: (value: boolean) => void;
};

export function Switch({ label, hideLabel = false, description, size = "default", invalid, onChange, ...props }: SwitchProps) {
  const id = useId();
  const small = size === "small";
  return (
    <div className={cn("flex items-start justify-between gap-2 text-sm leading-normal", props.disabled && "opacity-50")}>
      <div className={hideLabel ? "sr-only" : "min-w-0 flex-1"}>
        <label htmlFor={id} className="font-medium">{label}</label>
        {description && <p id={id + "-detail"} className="mt-0.5 text-muted-foreground">{description}</p>}
      </div>
      <Primitive.Root
        {...props} id={id} aria-invalid={invalid || undefined}
        aria-describedby={description ? id + "-detail" : undefined}
        onCheckedChange={onChange}
        className={cn("inline-flex shrink-0 items-center rounded-full bg-border p-px transition-colors outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) data-checked:bg-primary aria-invalid:ring-1 aria-invalid:ring-destructive disabled:cursor-not-allowed", small ? "h-3.5 w-6" : "h-[1.125rem] w-8")}
      >
        <Primitive.Thumb className={cn("rounded-full bg-background shadow-sm transition-transform", small ? "size-3 data-checked:translate-x-2.5" : "size-4 data-checked:translate-x-3.5")} />
      </Primitive.Root>
    </div>
  );
}
