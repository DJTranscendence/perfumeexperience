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
>(({ className, rangeClassName, rangeStyle, thumbStyle, ...props }, ref) => {
  // Extract the color from thumbStyle for focus ring
  const accentColor = (thumbStyle as any)?.backgroundColor || 'hsl(var(--primary))';

  return (
    <SliderPrimitive.Root
      ref={ref}
      className={cn(
        "relative flex w-full touch-none select-none items-center",
        className
      )}
      {...props}
    >
      {/* Recessed 3D Track - Reduced height */}
      <SliderPrimitive.Track className="relative h-4 w-full grow overflow-hidden rounded-full bg-secondary/10 border border-black/5 shadow-[inset_0_2px_8px_rgba(0,0,0,0.3)]">
        <SliderPrimitive.Range 
          className={cn("absolute h-full transition-colors duration-500", rangeClassName)} 
          style={rangeStyle}
        />
      </SliderPrimitive.Track>

      {/* 3D Knob (The "Glass Sphere" Instrument) - Reduced size to ~65% (h-8/w-8) */}
      <SliderPrimitive.Thumb 
        className="relative block h-8 w-8 rounded-full ring-offset-background transition-all hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 shadow-[0_8px_16px_rgba(0,0,0,0.4),0_2px_4px_rgba(0,0,0,0.2)] cursor-pointer overflow-hidden" 
        style={{ ...thumbStyle, '--tw-ring-color': accentColor } as any}
      >
        {/* Core Scent DNA Color */}
        <div 
          className="absolute inset-0 w-full h-full transition-colors duration-500" 
          style={{ backgroundColor: accentColor }} 
        />

        {/* Glass Ball Graphic Overlay - Screen blending for highlights */}
        <div 
          className="absolute inset-0 w-full h-full opacity-80 mix-blend-screen bg-cover bg-center pointer-events-none scale-110"
          style={{ backgroundImage: `url("${GLASS_BALL_URL}")` }}
        />
        
        {/* Subtle highlight glare on the glass */}
        <div className="absolute top-[10%] left-[20%] w-[40%] h-[30%] bg-white/20 rounded-full blur-[2px] rotate-[-20deg] pointer-events-none" />
        
        {/* Final 3D outer gloss finish */}
        <div className="absolute inset-0 rounded-full shadow-[inset_0_1px_2px_rgba(255,255,255,0.5)] pointer-events-none" />
      </SliderPrimitive.Thumb>
    </SliderPrimitive.Root>
  )
})
Slider.displayName = SliderPrimitive.Root.displayName

export { Slider }
