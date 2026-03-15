
"use client";

import Image from "next/image";
import Link from "next/link";

type PerfumeCardProps = {
  perfume: any;
};

export function PerfumeCard({ perfume }: PerfumeCardProps) {
  // Use mainImageUrl from Firestore or fallback to imageUrl from static data
  const displayImage = perfume.mainImageUrl || perfume.imageUrl;
  
  return (
    <div className="group w-full max-w-[280px] mx-auto animate-in fade-in duration-700">
      <Link href={`/perfumes/${perfume.id}`} className="block">
        {/* IMAGE CONTAINER - Explicit relative parent for next/image fill */}
        <div className="relative w-full h-[360px] rounded-2xl overflow-hidden bg-neutral-100 shadow-sm border border-primary/5 transition-all duration-500 group-hover:shadow-xl group-hover:-translate-y-1">
          {displayImage ? (
            <Image
              src={displayImage}
              alt={perfume.name}
              fill
              sizes="(max-width: 768px) 100vw, 280px"
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
              priority
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-muted text-muted-foreground text-xs uppercase tracking-widest">
              No Image
            </div>
          )}
          {/* Luxury soft overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500"></div>
        </div>

        {/* TITLE SECTION */}
        <div className="mt-5 text-center">
          <span className="text-[10px] uppercase tracking-[0.25em] text-secondary font-bold mb-1.5 block">
            {perfume.noteFamilies?.[0] || perfume.category}
          </span>
          <h3 className="text-sm font-headline tracking-widest text-neutral-800 group-hover:text-primary transition-colors uppercase font-bold">
            {perfume.name}
          </h3>
          <p className="text-xs italic text-muted-foreground mt-1.5">
            {perfume.price}
          </p>
        </div>
      </Link>
    </div>
  );
}
