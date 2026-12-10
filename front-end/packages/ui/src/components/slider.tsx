"use client";

import { Slider as Primitive } from "@base-ui/react/slider";
import { useEffect, useImperativeHandle, useRef, useState } from "react";
import { cn } from "../lib/utils";
import "./slider.css";

export function Slider({ className, style, value, defaultValue, min = 0, max = 100, onInput, ref, ...props }: React.ComponentProps<"input">) {
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current!, []);
  const [inputValue, setInputValue] = useState<number | undefined>();
  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    const sync = () => setInputValue(input.valueAsNumber);
    let frame = 0;
    const onReset = () => { frame = requestAnimationFrame(sync); };
    const form = input.form;
    form?.addEventListener("reset", onReset);
    return () => { cancelAnimationFrame(frame); form?.removeEventListener("reset", onReset); };
  }, [props.form]);
  const fallback = (Number(min) + Number(max)) / 2;
  const actual = Number(value ?? inputValue ?? defaultValue ?? fallback);
  const fraction = Math.max(0, Math.min(1, (actual - Number(min)) / (Number(max) - Number(min)) || 0));
  return <input {...props} ref={inputRef} type="range" min={min} max={max} value={value} defaultValue={defaultValue}
    onInput={event => { setInputValue(event.currentTarget.valueAsNumber); onInput?.(event); }}
    className={cn("lounge-native-slider", className)}
    style={{ ...style, "--slider-fill": fraction * 100 + "%" } as React.CSSProperties} />;
}

type RangeSliderProps = Primitive.Root.Props<readonly number[]> & { thumbLabels: string[] };

export function RangeSlider({ thumbLabels, className, orientation = "horizontal", ...props }: RangeSliderProps) {
  const vertical = orientation === "vertical";
  return (
    <Primitive.Root {...props} orientation={orientation} className={state => cn(vertical ? "h-40" : "w-full", "data-disabled:opacity-50", typeof className === "function" ? className(state) : className)}>
      <Primitive.Control className={cn("relative flex touch-none items-center justify-center select-none", vertical ? "h-full w-6" : "h-6 w-full")}>
        <Primitive.Track className={cn("relative rounded-full bg-muted", vertical ? "h-full w-1" : "h-1 w-full")}>
          <Primitive.Indicator className="rounded-full bg-primary" />
          {thumbLabels.map((label, index) => <Primitive.Thumb key={index} index={index} aria-label={label} className="size-3 rounded-full border border-ring bg-white outline-none focus-within:ring-(length:--focus-ring-width) focus-within:ring-(--focus-ring-color)" />)}
        </Primitive.Track>
      </Primitive.Control>
    </Primitive.Root>
  );
}
