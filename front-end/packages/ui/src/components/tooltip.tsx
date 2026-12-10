"use client";

import { useId } from "react";
import { Tooltip as Primitive } from "@base-ui/react/tooltip";
import { Button } from "./button";

type TooltipProps = {
  label: string;
  description: React.ReactNode;
  triggerContent?: React.ReactNode;
  disabled?: boolean;
  side?: "top" | "right" | "bottom" | "left";
  defaultOpen?: boolean;
};

export function Tooltip({ label, description, side = "top", defaultOpen, triggerContent, disabled }: TooltipProps) {
  const descriptionId = useId();
  return (
    <Primitive.Provider>
      <Primitive.Root defaultOpen={defaultOpen}>
        {disabled ? (
          <Primitive.Trigger aria-label={label} aria-describedby={descriptionId} render={<span tabIndex={0} className="inline-flex" />}>
            <Button variant="secondary" disabled className="pointer-events-none">{label}</Button>
          </Primitive.Trigger>
        ) : <Primitive.Trigger aria-label={label} aria-describedby={descriptionId} render={<Button variant="secondary" />}>{triggerContent ?? label}</Primitive.Trigger>}
        <Primitive.Portal keepMounted>
          <Primitive.Positioner className="z-50" side={side} sideOffset={6}>
            <Primitive.Popup id={descriptionId} role="tooltip" className="tlds-popup w-fit min-w-0 max-w-64 rounded-md border-0 bg-primary px-3 py-2 text-sm leading-normal text-primary-foreground shadow-md">
              {description}
              <Primitive.Arrow className="size-2 rotate-45 rounded-[1px] bg-primary data-[side=top]:-bottom-1 data-[side=bottom]:-top-1 data-[side=left]:-right-1 data-[side=right]:-left-1" />
            </Primitive.Popup>
          </Primitive.Positioner>
        </Primitive.Portal>
      </Primitive.Root>
    </Primitive.Provider>
  );
}
