"use client";

import { useEffect, useId, useImperativeHandle, useRef, useState, type ComponentPropsWithRef } from "react";
import { LoungeIcon } from "./icon";
import { Popover } from "@base-ui/react/popover";
import { Calendar, type CalendarRange } from "./calendar";
import { Button } from "./button";
import { cn } from "../lib/utils";

type DatePickerProps = Omit<ComponentPropsWithRef<"input">, "type" | "value" | "defaultValue" | "size"> & {
  value?: string;
  defaultValue?: string;
  label?: string;
  defaultMonth?: string;
  defaultOpen?: boolean;
  locale?: string;
  mode?: "single" | "range" | "date-time";
  range?: CalendarRange | null;
  defaultRange?: CalendarRange;
  onRangeChange?: (range: CalendarRange) => void;
  endName?: string;
  timeLabel?: string;
  timeName?: string;
  time?: string;
  defaultTime?: string;
  onTimeChange?: (time: string) => void;
  captionLayout?: "label" | "dropdown";
  /** field는 입력칸 모양(2026.12.16)입니다. 기간 조회처럼 두 칸을 나란히 놓을 때 부모 폭을 채웁니다. */
  appearance?: "button" | "field";
};

export function DatePicker({
  value, defaultValue = "", label, defaultMonth, defaultOpen = false, locale = "ko-KR",
  mode = "single", range, defaultRange, onRangeChange, endName, timeLabel = "시간", timeName,
  time, defaultTime, onTimeChange, captionLayout, appearance = "button", placeholder = "날짜 선택",
  onChange, className, min, max, disabled, readOnly, id, ref, ...inputProps
}: DatePickerProps) {
  const autoId = useId();
  const fieldId = id || autoId;
  const input = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => input.current as HTMLInputElement, []);
  const [open, setOpen] = useState(defaultOpen);
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const [localRange, setLocalRange] = useState<CalendarRange | undefined>(defaultRange);
  const selected = value ?? uncontrolled;
  const interval = range === undefined ? localRange : range;
  const isRange = mode === "range";
  const withTime = mode === "date-time";

  useEffect(() => {
    const form = input.current?.form;
    function reset(event: Event) {
      queueMicrotask(() => {
        if (event.defaultPrevented) return;
        setUncontrolled(defaultValue);
        setLocalRange(defaultRange);
        setOpen(false);
      });
    }
    form?.addEventListener("reset", reset);
    return () => form?.removeEventListener("reset", reset);
  }, [defaultValue, defaultRange, inputProps.form]);

  function format(date: string) {
    if (appearance === "field") return date.replaceAll("-", ".");
    const day = new Date(date + "T12:00:00");
    return Number.isNaN(day.getTime()) ? placeholder : new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(day);
  }
  let text = selected ? format(selected) : placeholder;
  if (isRange) {
    const separator = locale.startsWith("ko") ? "~" : "–";
    text = interval?.from ? format(interval.from) + separator + (interval.to ? format(interval.to) : "") : placeholder;
  }

  function choose(date: string) {
    if (isRange) {
      const next = !interval?.from || interval.to || date < interval.from ? { from: date } : { from: interval.from, to: date };
      setLocalRange(next);
      onRangeChange?.(next);
      if (next.to) setOpen(false);
      return;
    }
    const field = input.current;
    if (!field) return;
    // A real input forwards both the native form value and React's change event.
    const write = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    write?.call(field, date);
    field.dispatchEvent(new Event("change", { bubbles: true }));
    setOpen(false);
  }

  return (
    <div className={cn("flex max-w-full flex-wrap items-start gap-5", appearance === "field" && "w-full")}>
      <div className={cn("grid min-w-0 max-w-full gap-2", appearance === "field" && "flex-1")}>
        {label && <label htmlFor={fieldId} className="text-sm font-medium">{label}</label>}
        {isRange ? <>
          <input ref={input} type="hidden" name={inputProps.name} form={inputProps.form} value={interval?.from || ""} disabled={disabled} />
          <input type="hidden" name={endName} form={inputProps.form} value={interval?.to || ""} disabled={disabled} />
        </> : (
          <input {...inputProps} ref={input} type="date" aria-hidden tabIndex={-1} className="sr-only" disabled={disabled} readOnly={readOnly}
            value={value} defaultValue={value === undefined ? defaultValue : undefined} min={min} max={max}
            onChange={event => { setUncontrolled(event.currentTarget.value); onChange?.(event); }} />
        )}
        <Popover.Root open={open} onOpenChange={setOpen}>
          <Popover.Trigger id={fieldId} aria-label={inputProps["aria-label"]} aria-labelledby={inputProps["aria-labelledby"]}
            aria-describedby={inputProps["aria-describedby"]} aria-invalid={inputProps["aria-invalid"]}
            disabled={disabled || readOnly} render={<Button type="button" variant="secondary" />}
            className={cn("flex max-w-full justify-start", isRange ? "min-w-60" : withTime ? "w-[13.25rem] justify-between" : appearance === "field" ? "w-full min-w-0 border-ring aria-invalid:border-destructive bg-background px-2.5 text-sm font-normal text-foreground" : "min-w-44", className)}>
            {isRange && <LoungeIcon name="calendar-days" size={16} aria-hidden />}{text}{withTime && <LoungeIcon name="chevron-down" size={16} aria-hidden />}
          </Popover.Trigger>
          <Popover.Portal><Popover.Positioner align="start" sideOffset={3} className="z-50">
            <Popover.Popup className="tlds-popup block! min-w-0! max-w-(--available-width) border-0! bg-transparent! p-0! shadow-none!">
              <Calendar minimumWeeks={withTime || isRange ? 5 : 4} months={isRange ? 2 : 1}
                captionLayout={captionLayout ?? (withTime ? "dropdown" : "label")}
                value={isRange ? undefined : selected} range={isRange ? interval ?? undefined : undefined}
                min={min?.toString()} max={max?.toString()} defaultMonth={defaultMonth} locale={locale} onChange={choose} />
            </Popover.Popup>
          </Popover.Positioner></Popover.Portal>
        </Popover.Root>
      </div>
      {withTime && <label className="grid gap-2 text-sm font-medium">
        {timeLabel}
        <input aria-label={timeLabel} type="time" step={inputProps.step ?? 1} name={timeName} form={inputProps.form}
          value={time} defaultValue={time === undefined ? defaultTime : undefined} disabled={disabled} readOnly={readOnly}
          onChange={event => onTimeChange?.(event.currentTarget.value)}
          className="h-10 min-w-0 rounded-sm border bg-background px-2.5 text-sm font-normal" />
      </label>}
    </div>
  );
}
