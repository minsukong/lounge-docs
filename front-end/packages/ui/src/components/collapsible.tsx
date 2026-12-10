"use client";

import { LoungeIcon } from "./icon";
import { Collapsible as Primitive } from "@base-ui/react/collapsible";

export function Collapsible({ label, children, ...props }: Omit<Primitive.Root.Props, "children"> & { label: string; children: React.ReactNode }) {
  return (
    <Primitive.Root {...props} className="group w-full max-w-96 rounded-xl border bg-card px-3 py-4 text-sm text-card-foreground">
      <Primitive.Trigger className="flex min-h-10 w-full items-center justify-between gap-2 rounded-sm px-2.5 text-start text-base font-medium transition-colors hover:bg-muted group-data-open:bg-muted">
        {label}<LoungeIcon name="chevron-down" aria-hidden className="size-4 text-muted-foreground transition-transform group-data-open:rotate-180" />
      </Primitive.Trigger>
      <Primitive.Panel data-motion="disclosure">
        <div className="grid gap-2 rounded-b-sm bg-muted px-2.5 pb-2.5">{children}</div>
      </Primitive.Panel>
    </Primitive.Root>
  );
}
