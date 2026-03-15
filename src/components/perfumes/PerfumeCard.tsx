
"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type PerfumeCardProps = {
  perfume: any;
};

export function PerfumeCard({ perfume }: PerfumeCardProps) {
  const displayImage = perfume.mainImageUrl || perfume.imageUrl;
  const primaryNote = perfume.noteFamilies?.[0] || perfume.category?.split(' ')[0] || "Essence";
  
  return (
    <div className="group w-full max-w-[350px] mx-auto animate-in fade-in duration-1000">
      {/* ELEGANT UNIFIED CARD */}
      <div className="relative flex flex-col bg-white/40 backdrop-blur-xl border border-primary/10 rounded-[2.5rem] overflow-hidden transition-all duration-700 hover:shadow-[0_20px_50px_rgba(221,180,80,0.15)] hover:-translate-y-2 hover:border-primary/30 p-6 h-full shadow-xl shadow-primary/5">
        
        {/* PRODUCT IMAGE SECTION */}
        <Link href={`/perfumes/${perfume.id}`} className="block mb-8 group-hover:opacity-90 transition-opacity">
          <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden bg-neutral-100/50 shadow-inner border border-primary/5">
            {displayImage ? (
              <Image
                src={displayImage}
                alt={perfume.name}
                fill
                sizes="(max-width: 768px) 100vw, 350px"
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                priority
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-muted text-muted-foreground text-[10px] uppercase tracking-[0.3em] font-bold">
                Awaiting Visual
              </div>
            )}
            {/* Subtle Glare Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          </div>
        </Link>

        {/* INFO SECTION - Matches User Image */}
        <div className="flex-1 flex flex-col items-center text-center space-y-5 px-2">
          {/* Note Category */}
          <span className="text-[11px] uppercase tracking-[0.6em] text-secondary/40 font-bold">
            {primaryNote}
          </span>
          
          {/* Product Name in Gold */}
          <Link href={`/perfumes/${perfume.id}`}>
            <h3 className="text-2xl md:text-3xl font-headline tracking-tight text-primary leading-[1.1] uppercase transition-colors hover:text-primary/80">
              {perfume.name}
            </h3>
          </Link>
          
          {/* Description - Italicized */}
          <p className="text-[13px] text-muted-foreground italic leading-relaxed font-body line-clamp-3">
            "{perfume.description}"
          </p>
          
          {/* Price - Gold & Italic */}
          <p className="text-xl font-headline text-primary italic tracking-widest pt-2">
            {perfume.price || "₹450.00"}
          </p>
        </div>

        {/* ACTIONS SECTION */}
        <div className="mt-10 grid grid-cols-2 gap-4 pt-6 border-t border-primary/10">
          <Link href={`/perfumes/${perfume.id}`} className="w-full">
            <Button 
              variant="ghost" 
              className="w-full rounded-full uppercase tracking-[0.2em] text-[9px] font-bold h-12 text-secondary/60 hover:text-primary hover:bg-primary/5 transition-all"
            >
              Explore
            </Button>
          </Link>
          <Link href={perfume.maromaUrl} target="_blank" className="w-full">
            <Button 
              className="w-full rounded-full bg-secondary hover:bg-secondary/90 text-white uppercase tracking-[0.2em] text-[9px] font-bold h-12 shadow-lg shadow-secondary/10 transition-all active:scale-95"
            >
              <ShoppingBag className="w-3 h-3 mr-2" />
              Buy Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
