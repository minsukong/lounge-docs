import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-sm border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-(--button-disabled-opacity) aria-invalid:border-destructive aria-invalid:ring-(length:--focus-ring-width) aria-invalid:ring-destructive-subtle aria-invalid:focus-visible:ring-destructive-subtle [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground focus-visible:border-ring",
        secondary:
          "border-primary bg-background text-primary hover:bg-primary-hover aria-expanded:bg-primary-hover",
        outline:
          "border-border bg-background text-foreground hover:bg-accent hover:opacity-(--button-third-hover-opacity) aria-expanded:bg-accent",
        ghost:
          "text-foreground hover:bg-muted focus-visible:border-ring aria-expanded:bg-muted",
        destructive: "bg-destructive-subtle text-destructive focus-visible:border-destructive-subtle",
        link: "text-foreground focus-visible:border-ring",
      },
      size: {
        compact: "h-(--button-height-compact) min-w-(--button-min-width-compact) rounded-lg px-(--button-padding-inline-compact) text-(length:--button-font-size-compact) leading-(--button-line-height) shadow-[0_1px_2px_rgb(0_0_0/0.1)]",
        default: "h-[var(--button-height-default)] text-(length:--button-font-size-default)",
        xs: "h-[var(--button-height-xs)] text-(length:--button-font-size-small) [&_svg:not([class*='size-'])]:size-(--button-icon-size-xs)",
        sm: "h-[var(--button-height-small)] text-(length:--button-font-size-small)",
        lg: "h-[var(--button-height-large)] text-(length:--button-font-size-default) font-bold",
        icon: "size-(--icon-button-size-default)",
        "icon-xs":
          "size-(--icon-button-size-xs) [&_svg:not([class*='size-'])]:size-(--icon-button-icon-size-xs)",
        "icon-sm": "size-(--icon-button-size-small)",
        "icon-lg": "size-(--icon-button-size-large)",
      },
    },
    compoundVariants: [
      {
        size: ["default", "xs", "sm", "lg"],
        class: "gap-(--button-gap) leading-(--button-line-height)",
      },
      { size: "xs", class: "px-[calc(var(--button-padding-inline-xs)-1px)]" },
      {
        size: ["default", "sm", "lg"],
        class: "px-[calc(var(--button-padding-inline-default)-1px)] [&_svg:not([class*='size-'])]:size-(--button-icon-size-default)",
      },
      {
        size: ["icon", "icon-sm", "icon-lg"],
        class: "[&_svg:not([class*='size-'])]:size-(--icon-button-icon-size-default)",
      },
      {
        variant: "default",
        size: ["compact", "default", "xs", "sm", "lg"],
        class: "hover:bg-(--button-primary-hover-background)",
      },
      {
        variant: "default",
        size: ["icon", "icon-xs", "icon-sm", "icon-lg"],
        class: "hover:opacity-(--icon-button-primary-hover-opacity)",
      },
      {
        variant: "destructive",
        size: ["default", "xs", "sm", "lg"],
        class: "hover:opacity-(--button-destructive-hover-opacity)",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
