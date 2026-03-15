
"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type PerfumeCardProps = {
  perfume: any;
};

/**
 * @fileOverview PerfumeCard component
 * Implements a strict 2:1 (H:W) luxury card design with lowercase titles
 * and prominent image focus.
 */
export function PerfumeCard({ perfume }: PerfumeCardProps) {
  const displayImage = perfume.mainImageUrl || perfume.imageUrl;
  const primaryNote = perfume.noteFamilies?.[0] || perfume.category?.split(' ')[0] || "Essence";
  
  return (
    <div className="group w-full flex justify-center animate-in fade-in duration-1000">
      {/* 2H x 1W Frame: 640px x 320px */}
      <div className="relative flex flex-col bg-white/60 backdrop-blur-xl border border-primary/10 rounded-[3.5rem] overflow-hidden transition-all duration-500 hover:shadow-[0_40px_80px_rgba(221,180,80,0.15)] hover:-translate-y-2 h-[640px] w-[320px] shadow-xl">
        
        {/* IMAGE SECTION (60% Height) */}
        <div className="relative w-full h-[60%] flex items-center justify-center p-12 bg-gradient-to-b from-primary/5 to-transparent">
          <Link href={`/perfumes/${perfume.id}`} className="relative w-full h-full">
            {displayImage ? (
              <Image
                src={displayImage}
                alt={perfume.name}
                fill
                sizes="300px"
                className="object-contain transition-transform duration-1000 group-hover:scale-110"
                priority
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground text-[10px] uppercase tracking-[0.3em]">
                Awaiting Essence
              </div>
            )}
          </Link>
          
          {/* Floating Note Badge */}
          <div className="absolute top-10 left-10">
            <span className="px-5 py-2 bg-white/95 backdrop-blur-md border border-primary/10 rounded-full text-[10px] uppercase tracking-[0.3em] font-bold text-primary shadow-sm">
              {primaryNote}
            </span>
          </div>
        </div>

        {/* CONTENT SECTION (40% Height) */}
        <div className="flex-1 px-10 pb-10 pt-4 flex flex-col items-center text-center">
          {/* Lowercase Title */}
          <Link href={`/perfumes/${perfume.id}`} className="mb-4">
            <h3 className="text-3xl font-headline lowercase tracking-tight text-secondary leading-[1.1] transition-colors hover:text-primary">
              {perfume.name}
            </h3>
          </Link>
          
          {/* Readable Description */}
          <p className="text-[14px] text-muted-foreground italic leading-relaxed font-body line-clamp-3 mb-6 px-2">
            {perfume.description}
          </p>
          
          {/* Price & Divider */}
          <div className="mt-auto w-full space-y-6">
            <p className="text-4xl font-headline text-primary italic tracking-tighter">
              {perfume.price || "₹450.00"}
            </p>
            
            <div className="w-12 h-[1px] bg-primary/20 mx-auto" />

            {/* Bottom Actions */}
            <div className="flex items-center justify-between w-full pt-2">
              <Link 
                href={`/perfumes/${perfume.id}`} 
                className="text-[11px] uppercase tracking-[0.3em] font-bold text-secondary/60 hover:text-primary transition-colors flex items-center group/link"
              >
                Details
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/link:translate-x-1" />
              </Link>
              
              <Link href={perfume.maromaUrl} target="_blank">
                <Button 
                  size="sm" 
                  className="h-14 bg-secondary hover:bg-primary text-white rounded-l-full rounded-r-none pr-10 pl-8 -mr-10 text-[11px] uppercase tracking-[0.3em] font-bold transition-all flex items-center gap-3 shadow-xl active:scale-95"
                >
                  <ShoppingBag className="w-4.5 h-4.5" />
                  Buy
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
