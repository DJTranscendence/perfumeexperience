
"use client";

import Image from "next/image";
import Link from "next/link";

type PerfumeCardProps = {
  perfume: any;
};

export function PerfumeCard({ perfume }: PerfumeCardProps) {
  const displayImage = perfume.mainImageUrl || perfume.imageUrl;
  
  return (
    <div className="group w-full max-w-[320px] mx-auto animate-in fade-in duration-700">
      <Link href={`/perfumes/${perfume.id}`} className="block">
        {/* IMAGE CONTAINER */}
        <div className="relative w-full h-[420px] rounded-[2rem] overflow-hidden bg-white/40 backdrop-blur-sm border border-primary/5 transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2">
          {displayImage ? (
            <Image
              src={displayImage}
              alt={perfume.name}
              fill
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
              priority
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-muted text-muted-foreground text-xs uppercase tracking-widest">
              No Image
            </div>
          )}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500"></div>
        </div>

        {/* INFO SECTION */}
        <div className="mt-8 text-center px-4">
          <span className="text-[10px] uppercase tracking-[0.4em] text-secondary/60 font-bold mb-3 block">
            {perfume.noteFamilies?.[0] || perfume.category}
          </span>
          <h3 className="text-lg font-headline tracking-widest text-secondary group-hover:text-primary transition-colors uppercase font-bold mb-2">
            {perfume.name}
          </h3>
          <p className="text-[11px] text-muted-foreground italic line-clamp-2 mb-4 leading-relaxed font-body">
            {perfume.description}
          </p>
          <p className="text-sm italic font-headline text-primary/80 tracking-widest">
            {perfume.price || "₹450.00"}
          </p>
        </div>
      </Link>
    </div>
  );
}
