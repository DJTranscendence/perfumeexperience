
"use client";

import Image from "next/image";
import Link from "next/link";
import { Perfume } from "@/data/perfumes";
import { Badge } from "@/components/ui/badge";

interface PerfumeCardProps {
  perfume: Perfume;
}

export function PerfumeCard({ perfume }: PerfumeCardProps) {
  return (
    <Link href={`/perfumes/${perfume.id}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-muted">
        <Image
          src={perfume.imageUrl}
          alt={perfume.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="text-white border border-white px-6 py-2 uppercase tracking-widest text-xs font-medium">Explore Scent</span>
        </div>
      </div>
      <div className="flex flex-col items-center text-center">
        <div className="flex gap-2 mb-2">
          {perfume.noteFamilies.slice(0, 2).map(family => (
            <span key={family} className="text-[10px] uppercase tracking-widest text-muted-foreground">
              {family}
            </span>
          ))}
        </div>
        <h3 className="text-xl font-headline mb-1 group-hover:text-primary transition-colors">{perfume.name}</h3>
        <p className="text-primary font-medium">{perfume.price}</p>
      </div>
    </Link>
  );
}
