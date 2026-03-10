
"use client";

import Image from "next/image";
import Link from "next/link";
import { Perfume } from "@/data/perfumes";

type PerfumeCardProps = {
  perfume: Perfume;
};

export function PerfumeCard({ perfume }: PerfumeCardProps) {
  return (
    <div className="group w-full max-w-[280px] mx-auto animate-in fade-in duration-700">
      <Link href={`/perfumes/${perfume.id}`} className="block">
        {/* IMAGE CONTAINER - Explicit relative parent for next/image fill */}
        <div className="relative w-full h-[360px] rounded-2xl overflow-hidden bg-neutral-100 shadow-sm border border-primary/5 transition-all duration-500 group-hover:shadow-xl group-hover:-translate-y-1">
          <Image
            src={perfume.imageUrl}
            alt={perfume.name}
            fill
            sizes="(max-width: 768px) 100vw, 280px"
            className="object-cover transition-transform duration-1000 group-hover:scale-110"
            priority
          />
          {/* Luxury soft overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500"></div>
        </div>

        {/* TITLE SECTION */}
        <div className="mt-5 text-center">
          <span className="text-[10px] uppercase tracking-[0.25em] text-secondary font-bold mb-1.5 block">
            {perfume.noteFamilies[0]}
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
