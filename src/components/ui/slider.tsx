"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"

import { cn } from "@/lib/utils"

interface SliderProps extends React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> {
  rangeClassName?: string;
  rangeStyle?: React.CSSProperties;
  thumbStyle?: React.CSSProperties;
}

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  SliderProps
>(({ className, rangeClassName, rangeStyle, thumbStyle, ...props }, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    className={cn(
      "relative flex w-full touch-none select-none items-center",
      className
    )}
    {...props}
  >
    <SliderPrimitive.Track className="relative h-5 w-full grow overflow-hidden rounded-full bg-secondary/10 border border-black/5 shadow-[inset_0_2px_6px_rgba(0,0,0,0.15)]">
      <SliderPrimitive.Range 
        className={cn("absolute h-full transition-colors duration-300", rangeClassName)} 
        style={rangeStyle}
      />
    </SliderPrimitive.Track>
    <SliderPrimitive.Thumb 
      className="block h-9 w-9 rounded-full border-[4px] border-white bg-primary ring-offset-background transition-all hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 shadow-[0_6px_12px_rgba(0,0,0,0.2),0_2px_4px_rgba(0,0,0,0.1)] cursor-pointer" 
      style={thumbStyle}
    />
  </SliderPrimitive.Root>
))
Slider.displayName = SliderPrimitive.Root.displayName

export { Slider }
