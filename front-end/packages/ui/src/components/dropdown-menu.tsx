"use client";

import { Menu as Primitive } from "@base-ui/react/menu";
import { LoungeIcon } from "./icon";
import { Button } from "./button";
import { BackgroundHold } from "../lib/layer-state";
import { cn } from "../lib/utils";

export type DropdownAction = {
  label: string;
  run?: () => void;
  disabled?: boolean;
  shortcut?: string;
  icon?: React.ReactNode;
  destructive?: boolean;
  groupLabel?: string;
  radioGroup?: { value: string; onChange: (value: string) => void; options: { label: string; icon?: React.ReactNode }[] };
  checked?: boolean;
  separatorBefore?: boolean;
  children?: DropdownAction[];
};

const itemStyle = "flex min-h-[1.8125rem] w-full items-center gap-2 rounded-md px-1.5 py-1 text-sm leading-normal outline-none data-highlighted:bg-accent data-disabled:text-muted-foreground [&_svg]:size-4 [&_svg]:shrink-0";

export function MenuItems({ actions }: { actions: DropdownAction[] }) {
  return actions.map((action) => (
    <div key={action.label} role="none">
      {action.separatorBefore && <Primitive.Separator className="-mx-1 my-1 border-t" />}
      {action.groupLabel && <div className="px-2 py-1 text-xs text-muted-foreground">{action.groupLabel}</div>}
      {action.radioGroup ? (
        <Primitive.RadioGroup aria-label={action.label} value={action.radioGroup.value} onValueChange={action.radioGroup.onChange}>
          {action.radioGroup.options.map(option => <Primitive.RadioItem key={option.label} value={option.label} className={itemStyle}>
            {option.icon}{option.label}<Primitive.RadioItemIndicator className="ms-auto"><LoungeIcon name="check" size={14} /></Primitive.RadioItemIndicator>
          </Primitive.RadioItem>)}
        </Primitive.RadioGroup>
      ) : action.children?.length ? (
        <Primitive.SubmenuRoot>
          <Primitive.SubmenuTrigger disabled={action.disabled} className={itemStyle}>
            {action.icon}{action.label}<LoungeIcon name="chevron-right" aria-hidden className="ml-auto size-4" />
          </Primitive.SubmenuTrigger>
          <MenuPanel actions={action.children} />
        </Primitive.SubmenuRoot>
      ) : action.checked !== undefined ? (
        <Primitive.CheckboxItem className={itemStyle} disabled={action.disabled} checked={action.checked} onCheckedChange={action.run}>
          {action.icon}{action.label}
          <Primitive.CheckboxItemIndicator className="ms-auto"><LoungeIcon name="check" aria-hidden size={14} /></Primitive.CheckboxItemIndicator>
        </Primitive.CheckboxItem>
      ) : (
        <Primitive.Item className={cn(itemStyle, action.destructive && "text-destructive")} onClick={action.run} disabled={action.disabled}>
          {action.icon}{action.label}{action.shortcut && <span className="ml-auto text-xs text-muted-foreground">{action.shortcut}</span>}
        </Primitive.Item>
      )}
    </div>
  ));
}

function MenuPanel({ actions, heading, wide }: { actions: DropdownAction[]; heading?: string; wide?: boolean }) {
  return (
    <Primitive.Portal>
      <BackgroundHold />
      <Primitive.Positioner sideOffset={4} align="start" className="z-50">
        <Primitive.Popup className={cn("tlds-popup !block !gap-0 !p-1", wide && "w-64")}>
          {heading && <div className="px-1.5 py-1 text-xs text-muted-foreground">{heading}</div>}
          <MenuItems actions={actions} />
        </Primitive.Popup>
      </Primitive.Positioner>
    </Primitive.Portal>
  );
}

export function DropdownMenu({ label, actions, heading, menubar = false, defaultOpen, trigger, icon }: {
  label: string;
  /** 버튼 대신 아바타처럼 다른 요소를 트리거로 쓸 때 넣습니다. label은 접근 가능한 이름이 됩니다. */
  trigger?: React.ReactNode;
  /** 넣으면 label을 접근 가능한 이름으로 쓰는 아이콘 버튼 트리거가 됩니다. */
  icon?: React.ReactNode;
  actions: DropdownAction[];
  heading?: string;
  menubar?: boolean;
  defaultOpen?: boolean;
}) {
  return (
    <Primitive.Root defaultOpen={defaultOpen}>
      {trigger ? (
        <Primitive.Trigger aria-label={label} className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring">{trigger}</Primitive.Trigger>
      ) : icon ? (
        <Primitive.Trigger aria-label={label} render={<Button size="icon" variant="secondary" />}>{icon}</Primitive.Trigger>
      ) : (
        <Primitive.Trigger render={<Button size={menubar ? "xs" : "default"} variant={menubar ? "ghost" : "secondary"} />}>{label}</Primitive.Trigger>
      )}
      <MenuPanel actions={actions} heading={heading} wide={menubar} />
    </Primitive.Root>
  );
}
