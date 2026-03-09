
'use client';

import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ScentDiscoveryScene } from "./ScentDiscoveryScene";

const BOTTLE_IMAGE_URL = "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Perfume%20bottle%20%2B%20quantity.png?alt=media&token=a78e8217-29c3-4fcc-8003-a33b2e647d14";

export function ScentExperienceHero() {
  return (
    <section className="relative w-full min-h-screen flex flex-col items-center bg-[#F9F5ED] pt-32 pb-16 overflow-hidden">
      {/* 1. Header Text */}
      <div className="container mx-auto px-4 z-40 text-center mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
        <h1 className="font-spartan text-lg md:text-xl uppercase tracking-[0.6em] text-foreground/80 mb-4 font-bold">
          Start Your Perfume Experience Here
        </h1>
        <div className="w-24 h-[1px] bg-primary/40 mx-auto"></div>
      </div>

      {/* 2. Main Sensory Visual Area - High-Depth 3D Scene */}
      <div className="relative w-full flex-1 flex items-center justify-center min-h-[600px]">
        
        {/* Three.js Background Loop */}
        <ScentDiscoveryScene />

        {/* Central Perfume Bottle Overlay - Perfectly Centered & Balanced Size */}
        <div 
          className="relative z-30 transition-all duration-1000 animate-in zoom-in-95 fade-in duration-1000 pointer-events-none"
          style={{ transform: 'translateY(130px)' }}
        >
          {/* Subtle Glow beneath bottle */}
          <div className="absolute inset-0 bg-primary/10 blur-[180px] -z-10 rounded-full scale-110"></div>
          
          {/* Base MD size was 462x605. 10% increase = 508x665 */}
          <div className="relative w-[340px] h-[530px] md:w-[508px] md:h-[665px]">
            <Image 
              src={BOTTLE_IMAGE_URL} 
              alt="Maroma Essence" 
              fill 
              className="object-contain drop-shadow-[0_60px_120px_rgba(0,0,0,0.25)]" 
              priority 
            />
          </div>
        </div>
      </div>

      {/* 3. Bottom Hero Content */}
      <div className="container mx-auto px-4 z-40 text-center mt-32 max-w-3xl animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-700">
        <h2 className="text-5xl md:text-7xl font-headline mb-4 tracking-tight">I am Sensual</h2>
        <p className="text-xs md:text-sm uppercase tracking-[0.5em] text-secondary/90 mb-10 font-spartan font-bold italic">eau de parfum</p>
        
        <div className="pt-4">
          <Link href="/perfumes">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-none px-20 h-16 uppercase tracking-[0.3em] text-[10px] font-bold shadow-2xl transition-all hover:scale-105 active:scale-95">
              Begin The Discovery
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
