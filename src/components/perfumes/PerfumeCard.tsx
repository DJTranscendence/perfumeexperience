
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
    <div className="group w-full animate-in fade-in duration-1000">
      {/* STANDARD DIMENSION LUXURY CARD */}
      <div className="relative flex flex-col bg-white/50 backdrop-blur-xl border border-primary/10 rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-[0_20px_50px_rgba(221,180,80,0.15)] hover:-translate-y-1 h-[580px] shadow-lg">
        
        {/* IMAGE FRAME (60% height) */}
        <div className="relative w-full h-[60%] bg-neutral-50/50 flex items-center justify-center p-8 transition-colors duration-500 group-hover:bg-white/80">
          <Link href={`/perfumes/${perfume.id}`} className="relative w-full h-full">
            {displayImage ? (
              <Image
                src={displayImage}
                alt={perfume.name}
                fill
                sizes="(max-width: 768px) 100vw, 300px"
                className="object-contain transition-transform duration-700 group-hover:scale-105"
                priority
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground text-[10px] uppercase tracking-[0.3em]">
                Awaiting Essence
              </div>
            )}
          </Link>
          
          {/* Subtle note badge overlay */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-white/80 backdrop-blur-md border border-primary/10 rounded-full text-[9px] uppercase tracking-widest font-bold text-primary">
              {primaryNote}
            </span>
          </div>
        </div>

        {/* INFO SECTION (40% height) */}
        <div className="flex-1 p-6 flex flex-col items-center text-center">
          {/* Product Name - Lowercase Serif */}
          <Link href={`/perfumes/${perfume.id}`} className="mb-3">
            <h3 className="text-2xl font-headline lowercase tracking-tight text-secondary leading-tight transition-colors hover:text-primary">
              {perfume.name}
            </h3>
          </Link>
          
          {/* Description - Readability focus */}
          <p className="text-[13px] text-muted-foreground italic leading-relaxed font-body line-clamp-3 mb-4 px-2">
            {perfume.description}
          </p>
          
          {/* Price & Actions */}
          <div className="mt-auto w-full flex flex-col items-center gap-4">
            <p className="text-xl font-headline text-primary italic tracking-wider">
              {perfume.price || "₹450.00"}
            </p>
            
            <div className="flex items-center justify-between w-full pt-4 border-t border-primary/5">
              <Link 
                href={`/perfumes/${perfume.id}`} 
                className="text-[10px] uppercase tracking-[0.2em] font-bold text-secondary/60 hover:text-primary transition-colors flex items-center"
              >
                Details
                <ArrowRight className="ml-1 w-3 h-3" />
              </Link>
              
              <Link href={perfume.maromaUrl} target="_blank">
                <Button 
                  size="sm" 
                  className="h-9 bg-secondary hover:bg-primary text-white rounded-full px-5 text-[10px] uppercase tracking-widest font-bold transition-all"
                >
                  <ShoppingBag className="w-3 h-3 mr-2" />
                  Buy Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
