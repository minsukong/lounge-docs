"use client";

import { Menubar as Primitive } from "@base-ui/react/menubar";
import { DropdownMenu } from "./dropdown-menu";

export function Menubar({ menus }: { menus: React.ComponentProps<typeof DropdownMenu>[] }) {
  return <Primitive className="inline-flex min-h-8 w-72 max-w-full items-center gap-1 rounded-lg border px-1">{menus.map((menu) => <DropdownMenu key={menu.label} {...menu} menubar />)}</Primitive>;
}
