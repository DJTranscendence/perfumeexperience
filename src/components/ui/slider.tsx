"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"

import { cn } from "@/lib/utils"

interface SliderProps extends React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> {
  rangeClassName?: string;
  rangeStyle?: React.CSSProperties;
  thumbStyle?: React.CSSProperties;
}

const GLASS_BALL_URL = "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Glass%20ball.jpg?alt=media&token=174326c5-9fce-493e-8bf6-6149dc149fee";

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
    <SliderPrimitive.Track className="relative h-6 w-full grow overflow-hidden rounded-full bg-secondary/10 border border-black/5 shadow-[inset_0_2px_8px_rgba(0,0,0,0.2)]">
      <SliderPrimitive.Range 
        className={cn("absolute h-full transition-colors duration-500", rangeClassName)} 
        style={rangeStyle}
      />
    </SliderPrimitive.Track>
    <SliderPrimitive.Thumb 
      className="relative block h-11 w-11 rounded-full border-[3px] border-white/90 ring-offset-background transition-all hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 shadow-[0_10px_20px_rgba(0,0,0,0.3),0_2px_4px_rgba(0,0,0,0.1)] cursor-pointer overflow-hidden" 
      style={thumbStyle}
    >
      {/* Glass Ball Graphic Overlay */}
      <div 
        className="absolute inset-0 w-full h-full opacity-80 mix-blend-screen bg-cover bg-center pointer-events-none"
        style={{ backgroundImage: `url("${GLASS_BALL_URL}")` }}
      />
      {/* Subtle inner glow to enhance the 3D effect */}
      <div className="absolute inset-0 rounded-full shadow-[inset_0_2px_4px_rgba(255,255,255,0.4)] pointer-events-none" />
    </SliderPrimitive.Thumb>
  </SliderPrimitive.Root>
))
Slider.displayName = SliderPrimitive.Root.displayName

export { Slider }
