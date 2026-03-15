
"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type PerfumeCardProps = {
  perfume: any;
};

/**
 * @fileOverview PerfumeCard component
 * Implements a strict 2H x 1W (2:1) luxury layout based on user reference.
 * Features: 60% image focus, U-shaped backdrop, price pill, and lowercase titles.
 */
export function PerfumeCard({ perfume }: PerfumeCardProps) {
  const displayImage = perfume.mainImageUrl || perfume.imageUrl;
  const primaryNote = perfume.noteFamilies?.[0] || "Essence";
  
  return (
    <div className="group w-full flex justify-center animate-in fade-in duration-1000">
      {/* 2H x 1W Frame: Fixed Aspect Ratio */}
      <div className="relative flex flex-col bg-white border border-primary/10 rounded-[3rem] overflow-hidden transition-all duration-500 hover:shadow-2xl w-full max-w-[320px] aspect-[1/2] shadow-xl">
        
        {/* TOP SECTION: IMAGE & DECORATIVE ARCH (60% Height) */}
        <div className="relative w-full h-[55%] bg-primary/10 flex items-center justify-center overflow-hidden">
          {/* U-Shaped Arch Backdrop */}
          <div className="absolute top-0 w-[85%] h-full bg-primary/20 rounded-b-full transition-transform duration-700 group-hover:scale-105" />
          
          {/* Note Badge (Top Left) */}
          <div className="absolute top-6 left-0 bg-white px-5 py-2 rounded-r-xl shadow-sm z-20">
            <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-primary">
              {primaryNote}
            </span>
          </div>

          {/* Product Image (Floating & Overlapping) */}
          <div className="relative z-10 w-full h-full p-10 flex items-center justify-center">
            {displayImage ? (
              <Image
                src={displayImage}
                alt={perfume.name}
                fill
                sizes="320px"
                className="object-contain transition-transform duration-1000 group-hover:scale-110 drop-shadow-2xl"
                priority
              />
            ) : (
              <div className="text-[10px] uppercase tracking-widest text-primary/40">Awaiting Essence</div>
            )}
          </div>
        </div>

        {/* BOTTOM SECTION: CONTENT & PRICING (40% Height) */}
        <div className="flex-1 px-6 pb-8 pt-4 flex flex-col bg-white relative">
          
          {/* Price Pill: Overlapping the transition */}
          <div className="relative -mt-12 mb-6 z-20">
            <div className="inline-flex items-center bg-gradient-to-r from-primary to-primary/80 pl-8 pr-12 py-4 rounded-r-full shadow-lg">
              <span className="text-4xl font-headline text-white italic tracking-tighter">
                {perfume.price || "₹450.0"}
              </span>
            </div>
          </div>

          {/* Lowercase Title */}
          <Link href={`/perfumes/${perfume.id}`} className="block mb-3">
            <h3 className="text-3xl font-headline lowercase tracking-tight text-secondary leading-tight transition-colors hover:text-primary">
              {perfume.name}
            </h3>
          </Link>
          
          {/* Readable Description */}
          <p className="text-[13px] text-muted-foreground italic leading-relaxed font-body line-clamp-4 mb-6">
            {perfume.description}
          </p>
          
          {/* Bottom Buy Button */}
          <div className="mt-auto w-full flex justify-center">
            <Link href={perfume.maromaUrl} target="_blank">
              <Button 
                size="sm" 
                className="h-12 px-10 bg-secondary hover:bg-primary text-white rounded-full text-[10px] uppercase tracking-[0.3em] font-bold transition-all shadow-lg active:scale-95"
              >
                Buy Now
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
