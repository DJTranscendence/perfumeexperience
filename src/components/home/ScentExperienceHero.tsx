'use client';

import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ScentDiscoveryScene } from "./ScentDiscoveryScene";

const BOTTLE_IMAGE_URL = "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Perfume%20bottle%20%2B%20quantity.png?alt=media&token=a78e8217-29c3-4fcc-8003-a33b2e647d14";

export function ScentExperienceHero() {
  return (
    <section className="relative w-full min-h-screen flex flex-col items-center bg-[#F9F5ED] pt-32 pb-16 overflow-hidden">
      {/* 1. Subtle Header Text */}
      <div className="container mx-auto px-4 z-40 text-center mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
        <h1 className="font-spartan text-sm md:text-base uppercase tracking-[0.8em] text-foreground/60 mb-4 font-bold">
          The Sensory Circle
        </h1>
        <div className="w-16 h-[1px] bg-primary/30 mx-auto"></div>
      </div>

      {/* 2. WebGL Discovery Area */}
      <div className="relative w-full flex-1 flex items-center justify-center min-h-[600px]">
        
        {/* Three.js Background Engine */}
        <ScentDiscoveryScene />

        {/* Central Perfume Bottle */}
        <div 
          className="relative z-30 transition-all duration-1000 animate-in zoom-in-95 fade-in duration-1000 pointer-events-none flex items-center justify-center"
          style={{ 
            transform: 'translateY(110px)',
            // Shadow moved here to parent to avoid interaction with the child's mask-image
            filter: 'drop-shadow(0 80px 160px rgba(0,0,0,0.25))'
          }}
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute inset-0 bg-primary/10 blur-[200px] -z-10 rounded-full scale-125"></div>
          
          {/* Bottle Dimensions */}
          <div className="relative w-[320px] h-[500px] md:w-[462px] md:h-[605px]">
            <Image 
              src={BOTTLE_IMAGE_URL} 
              alt="Maroma Essence" 
              fill 
              sizes="(max-width: 768px) 320px, 462px"
              className="object-contain"
              style={{
                // Mask isolates the cap (opaque) from the body (70% translucent)
                // Threshold increased to 35% to ensure the entire lid is opaque
                WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 35%, rgba(0,0,0,0.7) 35%, rgba(0,0,0,0.7) 100%)',
                maskImage: 'linear-gradient(to bottom, black 0%, black 35%, rgba(0,0,0,0.7) 35%, rgba(0,0,0,0.7) 100%)',
              }}
              priority 
            />
          </div>
        </div>
      </div>

      {/* 3. Hero CTA Content */}
      <div className="container mx-auto px-4 z-40 text-center mt-32 max-w-3xl animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-700">
        <h2 className="text-6xl md:text-8xl font-headline mb-4 tracking-tight">I am Sensual</h2>
        <p className="text-xs md:text-sm uppercase tracking-[0.6em] text-secondary/80 mb-12 font-spartan font-bold italic">eau de parfum</p>
        
        <div className="pt-4">
          <Link href="/perfumes">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-none px-20 h-16 uppercase tracking-[0.4em] text-[10px] font-bold shadow-2xl transition-all hover:scale-105 active:scale-95">
              Begin The Discovery
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
