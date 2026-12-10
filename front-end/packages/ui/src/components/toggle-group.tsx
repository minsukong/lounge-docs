"use client";

import { Toggle as PrimitiveToggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { cn } from "../lib/utils";

const sizes = { sm: "h-7 px-2", default: "h-8 px-2.5", lg: "h-9 px-2.5" };
type ToggleProps = React.ComponentProps<typeof PrimitiveToggle> & { size?: keyof typeof sizes; variant?: "outline" | "ghost" };

export function Toggle({ size = "default", variant = "outline", className, ...props }: ToggleProps) {
  return <PrimitiveToggle {...props} className={state => cn(
    "inline-flex items-center justify-center gap-1.5 rounded-lg text-sm font-medium leading-normal transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-muted disabled:opacity-50 [&_svg]:size-4",
    variant === "outline" && "border bg-background", sizes[size], typeof className === "function" ? className(state) : className
  )} />;
}

export function ToggleOptions({ options, icons, multiple = false, size, variant, orientation = "horizontal", label, disabled }: {
  options: string[];
  /** 옵션 이름별 아이콘입니다. 넣으면 아이콘만 보이고 옵션 이름은 접근 가능한 이름이 됩니다. */
  icons?: Partial<Record<string, React.ReactNode>>;
  multiple?: boolean; size?: keyof typeof sizes; variant?: ToggleProps["variant"];
  orientation?: "horizontal" | "vertical"; label?: string; disabled?: boolean;
}) {
  return (
    <ToggleGroup multiple={multiple} disabled={disabled} orientation={orientation} aria-label={label}
      className={cn("inline-flex", orientation === "vertical" ? "flex-col [&>button+button]:-mt-px [&>button:not(:first-child)]:rounded-t-none [&>button:not(:last-child)]:rounded-b-none" : "[&>button+button]:-ms-px [&>button:not(:first-child)]:rounded-s-none [&>button:not(:last-child)]:rounded-e-none")}>
      {options.map(option => <Toggle key={option} value={option} size={size} variant={variant} aria-label={icons?.[option] ? option : undefined}>{icons?.[option] ?? option}</Toggle>)}
    </ToggleGroup>
  );
}

export { ToggleGroup };
