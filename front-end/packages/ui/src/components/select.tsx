"use client";

import { useState } from "react";
import { useHoldBackground } from "../lib/layer-state";
import { LoungeIcon } from "./icon";
import { Select as Primitive } from "@base-ui/react/select";

type SelectProps = {
  label: string;
  options: (string | { label: string; items: string[] })[];
  placeholder?: string;
  value?: string | null;
  defaultValue?: string;
  disabled?: boolean;
  invalid?: boolean;
  alignItemWithTrigger?: boolean;
  defaultOpen?: boolean;
  onChange?: (value: string | null) => void;
};

export function Select({ label, options, placeholder = label, invalid, onChange, alignItemWithTrigger = false, ...props }: SelectProps) {
  // Select는 닫혀 있어도 목록을 미리 그려 둘 수 있어, Portal이 아니라 실제 열림 값으로 뒤 화면을 멈춥니다.
  const [open, setOpen] = useState(Boolean(props.defaultOpen));
  useHoldBackground(open);
  const values = options.flatMap(option => typeof option === "string" ? [option] : option.items);
  function renderOption(option: string) {
    return (<Primitive.Item key={option} value={option} className="tlds-option flex min-h-[1.8125rem] items-center justify-between gap-2 rounded-[0.375rem] px-2 py-1 leading-normal">
                  <Primitive.ItemText>{option}</Primitive.ItemText>
                  <Primitive.ItemIndicator><LoungeIcon name="check" aria-hidden className="size-4" /></Primitive.ItemIndicator>
                </Primitive.Item>);
  }
  return (
    <Primitive.Root {...props} items={values.map(value => ({ label: value, value }))} onValueChange={onChange} onOpenChange={setOpen}>
      <Primitive.Trigger aria-label={label} aria-invalid={invalid || undefined} className="flex h-10 w-full items-center justify-between gap-2 rounded-sm border border-input bg-background px-2.5 text-start text-base leading-normal outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) aria-invalid:border-destructive disabled:opacity-50 data-placeholder:text-muted-foreground">
        <Primitive.Value placeholder={placeholder} />
        <Primitive.Icon><LoungeIcon name="chevron-down" aria-hidden className="size-4 text-muted-foreground" /></Primitive.Icon>
      </Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Positioner className="z-50" align="start" alignItemWithTrigger={alignItemWithTrigger} sideOffset={4}>
          <Primitive.Popup className="tlds-popup max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) gap-0 overflow-y-auto rounded-lg p-1 text-sm">
            <Primitive.List>
              {options.map(option => typeof option === "string" ? renderOption(option) : (
                <Primitive.Group key={option.label}><Primitive.GroupLabel className="px-2 py-1 text-xs text-muted-foreground">{option.label}</Primitive.GroupLabel>
                  {option.items.map(renderOption)}
                </Primitive.Group>
              ))}
            </Primitive.List>
          </Primitive.Popup>
        </Primitive.Positioner>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
