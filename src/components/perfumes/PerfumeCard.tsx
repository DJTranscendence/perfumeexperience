
"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type PerfumeCardProps = {
  perfume: any;
};

/**
 * @fileOverview PerfumeCard component
 * Implements a strict high-fidelity luxury layout as per the provided screenshot.
 */
export function PerfumeCard({ perfume }: PerfumeCardProps) {
  const displayImage = perfume.mainImageUrl || perfume.imageUrl || perfume.image;
  const primaryNote = perfume.noteFamilies?.[0] || "Essence";
  
  return (
    <div className="group w-full flex justify-center animate-in fade-in duration-1000">
      {/* 2H x 1W Frame: Fixed Aspect Ratio */}
      <div className="relative flex flex-col bg-white border border-primary/10 rounded-[3.5rem] overflow-hidden transition-all duration-500 hover:shadow-2xl w-full max-w-[340px] aspect-[1/2] shadow-xl">
        
        {/* TOP SECTION: IMAGE & DECORATIVE ARCH (55% Height) */}
        <div className="relative w-full h-[55%] bg-primary/5 flex items-center justify-center overflow-hidden">
          {/* U-Shaped Arch Backdrop */}
          <div className="absolute top-0 w-[85%] h-full bg-primary/10 rounded-b-full transition-transform duration-700 group-hover:scale-105" />
          
          {/* Note Badge: Top-left white pill */}
          <div className="absolute top-8 left-8 bg-white px-5 py-2 rounded-full shadow-sm z-20">
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary">
              {primaryNote}
            </span>
          </div>

          {/* Product Image */}
          <div className="relative z-10 w-full h-full p-12 flex items-center justify-center">
            {displayImage ? (
              <div className="relative w-full h-full">
                <Image
                  src={displayImage}
                  alt={perfume.name}
                  fill
                  sizes="(max-width: 768px) 340px, 340px"
                  className="object-contain transition-transform duration-1000 group-hover:scale-110 drop-shadow-2xl"
                  priority
                />
              </div>
            ) : (
              <div className="text-[10px] uppercase tracking-widest text-primary/40 italic">Awaiting Essence</div>
            )}
          </div>
        </div>

        {/* BOTTOM SECTION: CONTENT & PRICING */}
        <div className="flex-1 px-8 pb-10 pt-4 flex flex-col items-center text-center bg-white relative">
          
          {/* Price Pill: Yellow with white border */}
          <div className="relative -mt-6 mb-8 z-20">
            <div className="inline-flex items-center bg-primary text-white px-8 py-3 rounded-full shadow-2xl border-4 border-white">
              <span className="text-xl font-headline italic tracking-tighter">
                {perfume.price || "₹450.00"}
              </span>
            </div>
          </div>

          {/* Title: lowercase headline */}
          <Link href={`/perfumes/${perfume.id}`} className="block mb-4 w-full">
            <h3 className="text-2xl font-headline lowercase tracking-tight text-secondary leading-[1.1] transition-colors hover:text-primary">
              {perfume.name}
            </h3>
          </Link>
          
          {/* Description: italic serif */}
          <p className="text-[14px] text-muted-foreground italic leading-relaxed font-headline line-clamp-3 mb-8 px-2">
            {perfume.description}
          </p>
          
          {/* Buy Now Button: Dark pill */}
          <div className="mt-auto w-full">
            <Link href={perfume.maromaUrl || perfume.url} target="_blank">
              <Button 
                className="w-full h-14 bg-[#1A1C22] hover:bg-primary text-white rounded-full text-[10px] uppercase tracking-[0.4em] font-bold transition-all shadow-xl active:scale-95 border-none"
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
