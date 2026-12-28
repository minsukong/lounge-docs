"use client";

import { BackgroundHold } from "../lib/layer-state";
import { MenuItems, type DropdownAction } from "./dropdown-menu";
import { ContextMenu as Primitive } from "@base-ui/react/context-menu";

export function ContextMenu({
  label,
  actions,
}: {
  label: string;
  actions: DropdownAction[];
}) {
  return (
    <Primitive.Root>
      <Primitive.Trigger tabIndex={0} className="grid h-24 w-64 max-w-full place-items-center rounded-lg border border-dashed px-3 text-center text-sm text-muted-foreground focus-visible:ring-2">{label}</Primitive.Trigger>
      <Primitive.Portal>
        <BackgroundHold />
        <Primitive.Positioner className="z-50">
          <Primitive.Popup className="tlds-popup !w-[13rem] !gap-0 !p-1">
            <MenuItems actions={actions} />
          </Primitive.Popup>
        </Primitive.Positioner>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
