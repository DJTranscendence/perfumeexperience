"use client";

import Image from "next/image";
import Link from "next/link";
import { Perfume } from "@/data/perfumes";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Eye } from "lucide-react";

interface PerfumeCardProps {
  perfume: Perfume;
}

export function PerfumeCard({ perfume }: PerfumeCardProps) {
  const imageUrl = perfume.imageUrl || "https://picsum.photos/seed/placeholder/600/800";

  return (
    <div className="group flex flex-col items-center text-center">
      {/* Container with relative positioning and explicit layout for next/image fill */}
      <div className="relative aspect-[3/4] w-full overflow-hidden mb-6 bg-muted rounded-2xl shadow-lg border border-primary/5">
        <Link href={`/perfumes/${perfume.id}`} className="relative block h-full w-full">
          <Image
            src={imageUrl}
            alt={perfume.name || "Maroma Perfume"}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            priority
          />
          {/* Overlay for hover effects */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4 z-10 pointer-events-none group-hover:pointer-events-auto">
            <Button variant="outline" className="rounded-none border-white text-white hover:bg-white hover:text-black px-6 py-2 uppercase tracking-widest text-xs font-medium">
              Explore Scent
            </Button>
            
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="secondary" className="rounded-none px-6 py-2 uppercase tracking-widest text-xs font-medium bg-white/90 text-black hover:bg-white">
                  <Eye className="w-4 h-4 mr-2" />
                  Quick View
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-none border-primary/20 p-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                  <div className="relative aspect-square md:aspect-auto h-full min-h-[400px]">
                    <Image 
                      src={imageUrl} 
                      alt={perfume.name || "Maroma Perfume"} 
                      fill 
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-8 flex flex-col justify-center bg-background">
                    <DialogHeader className="mb-6">
                      <div className="flex gap-2 mb-2">
                        {perfume.noteFamilies.map(f => (
                          <span key={f} className="text-[10px] uppercase tracking-widest font-bold text-secondary">{f}</span>
                        ))}
                      </div>
                      <DialogTitle className="text-4xl font-headline mb-2">{perfume.name}</DialogTitle>
                      <p className="text-xl font-headline italic text-primary">{perfume.price}</p>
                    </DialogHeader>

                    <p className="text-muted-foreground leading-relaxed mb-8">
                      {perfume.description}
                    </p>

                    <div className="mb-8">
                      <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground mb-3">Scent Profile</h4>
                      <div className="flex flex-wrap gap-2">
                        {perfume.topNotes.slice(0, 3).map(note => (
                          <span key={note} className="px-3 py-1 bg-primary/5 text-primary text-[10px] uppercase tracking-wider font-medium border border-primary/10">
                            {note}
                          </span>
                        ))}
                        <span className="text-[10px] text-muted-foreground flex items-center">...and more</span>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <Link href={`/perfumes/${perfume.id}`} className="flex-1">
                        <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-none uppercase tracking-widest text-xs h-12">
                          View Full Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </Link>
      </div>

      <div className="flex flex-col items-center">
        <div className="flex gap-2 mb-2">
          {perfume.noteFamilies.slice(0, 2).map(family => (
            <span key={family} className="text-[10px] uppercase tracking-widest text-muted-foreground">
              {family}
            </span>
          ))}
        </div>
        <Link href={`/perfumes/${perfume.id}`}>
          <h3 className="text-xl font-headline mb-1 hover:text-primary transition-colors cursor-pointer">{perfume.name}</h3>
        </Link>
        <p className="text-primary font-medium">{perfume.price}</p>
      </div>
    </div>
  );
}
