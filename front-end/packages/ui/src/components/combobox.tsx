"use client";

import { useRef, type ReactNode } from "react";
import { LoungeIcon } from "./icon";
import { Combobox as Primitive } from "@base-ui/react/combobox";
import { cn } from "../lib/utils";

type OptionGroup = { label: string; items: readonly string[] };
type CommonProps = {
  items: readonly string[] | readonly OptionGroup[];
  label: string;
  placeholder?: string;
  defaultOpen?: boolean;
  invalid?: boolean;
  disabled?: boolean;
  clearable?: boolean;
  autoHighlight?: boolean;
  name?: string;
  leadingIcon?: ReactNode;
  renderItem?: (value: string) => ReactNode;
  /** 입력 칸 영역 너비 등 겉모양 조정 */
  className?: string;
  /** 필드는 선택값만 보여 주고, 검색 입력은 목록 팝업 안에 둡니다. */
  searchInPopup?: boolean;
};
type Selection = {
  multiple?: false; value?: string | null; defaultValue?: string;
  onChange?: (value: string | null) => void;
} | {
  multiple: true; value?: string[]; defaultValue?: string[];
  onChange?: (value: string[]) => void;
};
export type ComboboxProps = CommonProps & Selection;

export function Combobox(props: ComboboxProps) {
  const { items, label, placeholder = label, defaultOpen, invalid, disabled, clearable, autoHighlight, name, renderItem, className, searchInPopup } = props;
  const anchor = useRef<HTMLDivElement>(null);
  const grouped = items.length > 0 && typeof items[0] !== "string";
  const control = cn(
    "flex max-w-full items-center gap-2 rounded-sm border bg-background focus-within:ring-(length:--focus-ring-width) focus-within:ring-(--focus-ring-color)",
    props.multiple ? "min-h-8 w-80 flex-wrap gap-1 px-1 py-0.5" : "h-10 w-[13.375rem] px-2.5",
    invalid ? "border-destructive" : "focus-within:border-ring",
    disabled && "opacity-50",
    className,
  );
  function option(item: string) {
    return (
      <Primitive.Item key={item} value={item} className="tlds-option flex! items-center justify-between gap-2 rounded-lg! px-1.5! py-1! text-sm">
        {renderItem ? renderItem(item) : item}<Primitive.ItemIndicator><LoungeIcon name="check" size={14} aria-hidden /></Primitive.ItemIndicator>
      </Primitive.Item>
    );
  }
  const content = <>
    <Primitive.Label className="sr-only">{label}</Primitive.Label>
    {props.multiple ? (
      <Primitive.Chips ref={anchor} className={control}>
        <Primitive.Value>
          {(selected: string[]) => <>
            {selected.map(item => <Primitive.Chip key={item} className="flex items-center gap-1 rounded-sm bg-secondary px-1.5 py-0.5 text-xs">
              {item}<Primitive.ChipRemove aria-label={item + " 삭제"}><LoungeIcon name="x" size={12} aria-hidden /></Primitive.ChipRemove>
            </Primitive.Chip>)}
            <Primitive.Input aria-invalid={invalid || undefined} placeholder={selected.length ? undefined : placeholder}
              className="min-w-8 flex-1 bg-transparent px-1 outline-none placeholder:text-muted-foreground" />
          </>}
        </Primitive.Value>
      </Primitive.Chips>
    ) : searchInPopup ? (
      <div ref={anchor} className={control}>
        <Primitive.Trigger aria-invalid={invalid || undefined} className="flex h-full min-w-0 flex-1 items-center justify-between gap-2 text-start text-sm outline-none">
          <span className="min-w-0 flex-1 truncate"><Primitive.Value>{(value: string | null) => value ?? <span className="text-muted-foreground">{placeholder}</span>}</Primitive.Value></span>
          <LoungeIcon name="info" size={16} aria-hidden className="text-muted-foreground" />
        </Primitive.Trigger>
      </div>
    ) : (
      <div ref={anchor} className={control}>
        {props.leadingIcon}
        <Primitive.Input aria-invalid={invalid || undefined} placeholder={placeholder} className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground" />
        {clearable && <Primitive.Clear aria-label="선택 초기화" className="grid size-5 place-items-center"><LoungeIcon name="x" size={14} aria-hidden /></Primitive.Clear>}
        <Primitive.Trigger aria-label="선택 목록" className="grid size-6 place-items-center text-muted-foreground"><LoungeIcon name="info" size={16} aria-hidden /></Primitive.Trigger>
      </div>
    )}
    <Primitive.Portal><Primitive.Positioner anchor={anchor} align="start" sideOffset={4} className="z-50">
      <Primitive.Popup className="tlds-popup w-[13.375rem]! max-w-(--available-width) gap-0! p-1!">
        {searchInPopup && <div className="p-1"><Primitive.Input aria-label={label} placeholder="검색" className="h-10 w-full rounded-sm border border-input bg-background px-2.5 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring" /></div>}
        <Primitive.Empty className="px-1.5 py-1 text-sm text-muted-foreground">검색 결과가 없습니다.</Primitive.Empty>
        <Primitive.List>{grouped
          ? (group: OptionGroup) => <Primitive.Group key={group.label} items={group.items} className="not-first:mt-1 not-first:border-t not-first:pt-1">
              <Primitive.GroupLabel className="px-1.5 py-1.5 text-xs text-muted-foreground">{group.label}</Primitive.GroupLabel>
              <Primitive.Collection>{option}</Primitive.Collection>
            </Primitive.Group>
          : option}
        </Primitive.List>
      </Primitive.Popup>
    </Primitive.Positioner></Primitive.Portal>
  </>;
  const common = { items, defaultOpen, disabled, autoHighlight, name };
  return props.multiple
    ? <Primitive.Root<string, true> {...common} multiple value={props.value} defaultValue={props.defaultValue} onValueChange={props.onChange}>{content}</Primitive.Root>
    : <Primitive.Root<string> {...common} value={props.value} defaultValue={props.defaultValue} onValueChange={props.onChange}>{content}</Primitive.Root>;
}
