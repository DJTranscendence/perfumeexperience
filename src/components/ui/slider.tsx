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
  // Extract the color from thumbStyle for internal layers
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
      {/* Recessed 3D Track */}
      <SliderPrimitive.Track className="relative h-6 w-full grow overflow-hidden rounded-full bg-secondary/10 border border-black/5 shadow-[inset_0_3px_10px_rgba(0,0,0,0.3)]">
        <SliderPrimitive.Range 
          className={cn("absolute h-full transition-colors duration-500", rangeClassName)} 
          style={rangeStyle}
        />
      </SliderPrimitive.Track>

      {/* 3D Knob (The "Glass Sphere" Instrument) */}
      <SliderPrimitive.Thumb 
        className="relative block h-12 w-12 rounded-full ring-offset-background transition-all hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 shadow-[0_12px_24px_rgba(0,0,0,0.4),0_4px_8px_rgba(0,0,0,0.2)] cursor-pointer" 
        style={thumbStyle} // This provides the outer "Highlight Ring"
      >
        {/* Inner White Ring for Luxury Contrast */}
        <div className="absolute inset-[3.5px] rounded-full bg-white/95 flex items-center justify-center overflow-hidden border border-black/5 shadow-inner">
           
           {/* Inner Color Core - matches the slider intensity */}
           <div 
             className="absolute inset-[2.5px] rounded-full transition-colors duration-500" 
             style={{ backgroundColor: accentColor }} 
           />

           {/* Glass Ball Graphic Overlay - Screen blending for highlights */}
           <div 
             className="absolute inset-0 w-full h-full opacity-90 mix-blend-screen bg-cover bg-center pointer-events-none"
             style={{ backgroundImage: `url("${GLASS_BALL_URL}")` }}
           />
           
           {/* Subtle highlight glare on the glass */}
           <div className="absolute top-[10%] left-[20%] w-[40%] h-[30%] bg-white/20 rounded-full blur-[2px] rotate-[-20deg] pointer-events-none" />
        </div>
        
        {/* Final 3D outer gloss finish */}
        <div className="absolute inset-0 rounded-full shadow-[inset_0_2px_4px_rgba(255,255,255,0.5)] pointer-events-none" />
      </SliderPrimitive.Thumb>
    </SliderPrimitive.Root>
  )
})
Slider.displayName = SliderPrimitive.Root.displayName

export { Slider }
