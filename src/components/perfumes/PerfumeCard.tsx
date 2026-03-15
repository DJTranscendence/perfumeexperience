
"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

type PerfumeCardProps = {
  perfume: any;
};

export function PerfumeCard({ perfume }: PerfumeCardProps) {
  const displayImage = perfume.mainImageUrl || perfume.imageUrl;
  const primaryNote = perfume.noteFamilies?.[0] || perfume.category?.split(' ')[0] || "Essence";
  
  return (
    <div className="group w-full max-w-[280px] mx-auto animate-in fade-in duration-1000">
      {/* TALL LUXURY CARD */}
      <div className="relative flex flex-col bg-white/40 backdrop-blur-xl border border-primary/10 rounded-[4rem] overflow-hidden transition-all duration-700 hover:shadow-[0_30px_60px_rgba(221,180,80,0.12)] hover:-translate-y-2 p-8 h-[750px] shadow-xl shadow-primary/5">
        
        {/* IMAGE FRAME (60% weight) */}
        <div className="relative w-full h-[320px] rounded-[3rem] overflow-hidden bg-white/60 mb-10 flex items-center justify-center p-8 group-hover:bg-white transition-colors duration-700">
          <Link href={`/perfumes/${perfume.id}`} className="relative w-full h-full">
            {displayImage ? (
              <Image
                src={displayImage}
                alt={perfume.name}
                fill
                sizes="280px"
                className="object-contain transition-transform duration-1000 group-hover:scale-110"
                priority
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground text-[8px] uppercase tracking-[0.3em]">
                Awaiting Essence
              </div>
            )}
          </Link>
        </div>

        {/* INFO SECTION */}
        <div className="flex-1 flex flex-col items-center text-center space-y-6">
          {/* Note Category */}
          <span className="text-[10px] uppercase tracking-[0.6em] text-secondary/40 font-bold">
            {primaryNote}
          </span>
          
          {/* Product Name - Lowercase Serif */}
          <Link href={`/perfumes/${perfume.id}`}>
            <h3 className="text-3xl font-headline lowercase tracking-tight text-primary leading-[1.1] transition-colors hover:text-primary/80">
              {perfume.name}
            </h3>
          </Link>
          
          {/* Description */}
          <p className="text-[13px] text-muted-foreground italic leading-relaxed font-body px-2">
            "{perfume.description}"
          </p>
          
          {/* Price */}
          <p className="text-2xl font-headline text-primary italic tracking-widest mt-auto">
            {perfume.price || "₹450.00"}
          </p>
        </div>

        {/* ACTIONS SECTION */}
        <div className="mt-8 pt-8 border-t border-primary/5 flex items-center justify-between">
          <Link 
            href={`/perfumes/${perfume.id}`} 
            className="text-[10px] uppercase tracking-[0.3em] font-bold text-secondary/60 hover:text-primary transition-colors"
          >
            Explore
          </Link>
          
          <Link href={perfume.maromaUrl} target="_blank">
            <button className="w-16 h-16 rounded-full bg-secondary hover:bg-secondary/90 text-white flex items-center justify-center shadow-lg transition-all active:scale-95 group">
              <span className="text-[9px] uppercase tracking-widest font-bold">Buy Now</span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
