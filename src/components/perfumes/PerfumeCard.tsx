"use client";

import Image from "next/image";
import Link from "next/link";
import { Perfume } from "@/data/perfumes";

type PerfumeCardProps = {
  perfume: Perfume;
};

export function PerfumeCard({ perfume }: PerfumeCardProps) {
  return (
    <div className="group w-full max-w-[280px] mx-auto">
      <Link href={`/perfumes/${perfume.id}`}>
        {/* IMAGE CONTAINER - Fixed Next.js layout box with relative positioning and defined aspect ratio */}
        <div className="relative w-full h-[360px] rounded-2xl overflow-hidden bg-neutral-200 shadow-sm border border-primary/5">
          <Image
            src={perfume.imageUrl}
            alt={perfume.name}
            fill
            sizes="(max-width: 768px) 100vw, 280px"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            priority
          />
          {/* Subtle luxury overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500"></div>
        </div>

        {/* TITLE SECTION */}
        <div className="mt-4 text-center">
          <span className="text-[10px] uppercase tracking-[0.2em] text-secondary font-bold mb-1 block">
            {perfume.noteFamilies.slice(0, 1)}
          </span>
          <h3 className="text-sm font-headline tracking-widest text-neutral-800 group-hover:text-primary transition-colors uppercase">
            {perfume.name}
          </h3>
          <p className="text-xs italic text-muted-foreground mt-1">
            {perfume.price}
          </p>
        </div>
      </Link>
    </div>
  );
}
