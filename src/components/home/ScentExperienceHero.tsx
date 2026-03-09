
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const scentNotes = [
  { id: 1, name: "Rose", url: "", hint: "rose flower" },
  { id: 2, name: "Sandalwood", url: "", hint: "sandalwood bark" },
  { id: 3, name: "Bergamot", url: "", hint: "citrus fruit" },
  { id: 4, name: "Jasmine", url: "", hint: "jasmine blossom" },
  { id: 5, name: "Amber", url: "", hint: "amber resin" },
  { id: 6, name: "Oud", url: "", hint: "agarwood" },
  { id: 7, name: "Musk", url: "", hint: "musk fragrance" },
  { id: 8, name: "Vanilla", url: "", hint: "vanilla bean" },
];

const BOTTLE_IMAGE_URL = "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Perfume%20bottle%20%2B%20quantity.png?alt=media&token=a78e8217-29c3-4fcc-8003-a33b2e647d14";

export function ScentExperienceHero() {
  return (
    <section className="relative w-full min-h-screen flex flex-col items-center bg-[#F9F5ED] pt-32 pb-16 overflow-hidden">
      {/* 1. Header Text - League Spartan */}
      <div className="container mx-auto px-4 z-40 text-center mb-16 animate-in fade-in slide-in-from-top-4 duration-1000">
        <h1 className="font-spartan text-lg md:text-xl uppercase tracking-[0.6em] text-foreground/80 mb-4 font-bold">
          Start Your Perfume Experience Here
        </h1>
        <div className="w-24 h-[1px] bg-primary/40 mx-auto"></div>
      </div>

      {/* 2. Main Sensory Visual Area */}
      <div className="relative w-full max-w-7xl mx-auto flex items-center justify-center flex-1 min-h-[500px]">
        
        {/* Scrolling Background Layer */}
        <div className="absolute inset-0 flex items-center overflow-hidden z-10 pointer-events-none">
          <div className="flex animate-infinite-scroll gap-8 whitespace-nowrap py-12">
            {[...scentNotes, ...scentNotes].map((note, idx) => (
              <div 
                key={`${note.id}-${idx}`} 
                className="relative w-[160px] md:w-[220px] h-[480px] flex-shrink-0 overflow-hidden shadow-xl bg-muted/20 border border-primary/5"
              >
                {note.url && (
                  <Image
                    src={note.url}
                    alt={note.name}
                    fill
                    className="object-cover grayscale-[0.3] brightness-90"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/20"></div>
                <div className="absolute bottom-6 left-0 w-full text-center">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-foreground/40 font-spartan font-bold">{note.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Central Perfume Bottle Overlay - Vertically offset slightly below center, resized to 65% */}
        <div className="relative z-30 transform translate-y-12 transition-all duration-1000 animate-in zoom-in-95 fade-in duration-1000 delay-500">
          <div className="absolute inset-0 bg-primary/10 blur-[120px] -z-10 rounded-full"></div>
          
          {/* Dimensions reduced to ~65% of previous (340x520 -> 220x340, 500x650 -> 325x420) */}
          <div className="relative w-[220px] h-[340px] md:w-[325px] md:h-[420px] opacity-70">
            <Image 
              src={BOTTLE_IMAGE_URL} 
              alt="Maroma Essence" 
              fill 
              className="object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.15)]" 
              priority 
            />
          </div>
        </div>
      </div>

      {/* 3. Bottom Hero Content */}
      <div className="container mx-auto px-4 z-40 text-center mt-20 max-w-3xl animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-700">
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
