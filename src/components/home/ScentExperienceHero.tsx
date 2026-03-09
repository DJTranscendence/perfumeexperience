
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const scentNotes = [
  { id: 1, name: "Rose", url: "https://picsum.photos/seed/fragrance-rose/300/600", hint: "rose flower" },
  { id: 2, name: "Sandalwood", url: "https://picsum.photos/seed/fragrance-sandalwood/300/600", hint: "sandalwood bark" },
  { id: 3, name: "Bergamot", url: "https://picsum.photos/seed/fragrance-bergamot/300/600", hint: "citrus fruit" },
  { id: 4, name: "Jasmine", url: "https://picsum.photos/seed/fragrance-jasmine/300/600", hint: "jasmine blossom" },
  { id: 5, name: "Amber", url: "https://picsum.photos/seed/fragrance-amber/300/600", hint: "amber resin" },
  { id: 6, name: "Oud", url: "https://picsum.photos/seed/fragrance-oud/300/600", hint: "agarwood" },
  { id: 7, name: "Musk", url: "https://picsum.photos/seed/fragrance-musk/300/600", hint: "musk fragrance" },
  { id: 8, name: "Vanilla", url: "https://picsum.photos/seed/fragrance-vanilla/300/600", hint: "vanilla bean" },
];

export function ScentExperienceHero() {
  return (
    <section className="relative w-full min-h-screen flex flex-col items-center bg-[#F9F5ED] pt-32 pb-16 overflow-hidden">
      {/* 1. Header Text - Top Priority */}
      <div className="container mx-auto px-4 z-40 text-center mb-16 animate-in fade-in slide-in-from-top-4 duration-1000">
        <h1 className="font-spartan text-lg md:text-xl uppercase tracking-[0.6em] text-foreground/80 mb-4 font-bold">
          Start Your Perfume Experience Here
        </h1>
        <div className="w-24 h-[1px] bg-primary/40 mx-auto"></div>
      </div>

      {/* 2. Main Sensory Visual Area */}
      <div className="relative w-full max-w-7xl mx-auto flex items-center justify-center flex-1 min-h-[500px]">
        
        {/* Scrolling Background Layer (Z-10) */}
        <div className="absolute inset-0 flex items-center overflow-hidden z-10 pointer-events-none">
          <div className="flex animate-infinite-scroll gap-8 whitespace-nowrap py-12">
            {[...scentNotes, ...scentNotes].map((note, idx) => (
              <div 
                key={`${note.id}-${idx}`} 
                className="relative w-[160px] md:w-[220px] h-[480px] flex-shrink-0 overflow-hidden shadow-xl"
              >
                <Image
                  src={note.url}
                  alt={note.name}
                  fill
                  className="object-cover grayscale-[0.3] brightness-90"
                  data-ai-hint={note.hint}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/40"></div>
                <div className="absolute bottom-6 left-0 w-full text-center">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-white font-spartan font-bold">{note.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Central Perfume Bottle Overlay (Z-30) */}
        <div className="relative z-30 transform transition-all duration-1000 animate-in zoom-in-95 fade-in duration-1000 delay-500">
          {/* Subtle Glow behind the bottle */}
          <div className="absolute inset-0 bg-primary/30 blur-[150px] -z-10 rounded-full"></div>
          
          <div className="relative w-[340px] h-[520px] md:w-[500px] md:h-[650px]">
            <Image
              src="https://picsum.photos/seed/perfume-bottle-v1/800/1200"
              alt="Maroma Essence"
              fill
              className="object-contain opacity-60 drop-shadow-[0_30px_60px_rgba(0,0,0,0.3)]"
              priority
              data-ai-hint="perfume bottle"
            />
          </div>
        </div>
      </div>

      {/* 3. Bottom Hero Content */}
      <div className="container mx-auto px-4 z-40 text-center mt-12 max-w-3xl animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-700">
        <h2 className="text-5xl md:text-7xl font-headline mb-4 tracking-tight">I am Sensual</h2>
        <p className="text-xs md:text-sm uppercase tracking-[0.5em] text-secondary/90 mb-10 font-spartan font-bold italic">eau de parfum</p>
        
        <div className="pt-4">
          <Link href="/perfumes">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-none px-20 h-16 uppercase tracking-[0.3em] text-[10px] font-bold shadow-2xl transition-all hover:scale-105 active:scale-95">
              Begin The Discovery
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
