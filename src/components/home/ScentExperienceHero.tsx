
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import placeholderData from "@/app/lib/placeholder-images.json";

const scentNotes = [
  { id: 1, name: "Rose", url: "https://picsum.photos/seed/rose/300/600", hint: "rose floral" },
  { id: 2, name: "Sandalwood", url: "https://picsum.photos/seed/sandalwood/300/600", hint: "sandalwood wood" },
  { id: 3, name: "Bergamot", url: "https://picsum.photos/seed/citrus/300/600", hint: "citrus bergamot" },
  { id: 4, name: "Jasmine", url: "https://picsum.photos/seed/jasmine/300/600", hint: "jasmine flower" },
  { id: 5, name: "Amber", url: "https://picsum.photos/seed/amber/300/600", hint: "amber gold" },
  { id: 6, name: "Oud", url: "https://picsum.photos/seed/oud/300/600", hint: "oud resin" },
  { id: 7, name: "Musk", url: "https://picsum.photos/seed/musk/300/600", hint: "white musk" },
  { id: 8, name: "Vanilla", url: "https://picsum.photos/seed/vanilla/300/600", hint: "vanilla bean" },
];

export function ScentExperienceHero() {
  // Using perfume-gold for a clear bottle visual that works well with transparency
  const heroImage = placeholderData.placeholderImages.find(img => img.id === "perfume-gold");

  return (
    <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-[#F9F5ED] pt-24 pb-16">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/10 blur-[120px] rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 z-20 text-center mb-16 animate-in fade-in slide-in-from-top-4 duration-1000">
        <h1 className="font-spartan text-lg md:text-xl uppercase tracking-[0.5em] text-foreground/60 mb-3">
          Start Your Perfume Experience Here
        </h1>
        <div className="w-20 h-[1px] bg-primary/40 mx-auto"></div>
      </div>

      <div className="relative w-full max-w-6xl mx-auto flex items-center justify-center h-[550px]">
        {/* Scrolling Background Layer - These images move behind the bottle */}
        <div className="absolute inset-0 flex items-center overflow-hidden opacity-80">
          <div className="flex animate-infinite-scroll gap-6 whitespace-nowrap py-10">
            {[...scentNotes, ...scentNotes].map((note, idx) => (
              <div 
                key={`${note.id}-${idx}`} 
                className="relative w-[140px] md:w-[200px] h-[450px] flex-shrink-0 overflow-hidden shadow-2xl transition-transform duration-700 hover:scale-[1.02]"
              >
                <Image
                  src={note.url}
                  alt={note.name}
                  fill
                  className="object-cover grayscale-[0.1] hover:grayscale-0 transition-all duration-700"
                  data-ai-hint={note.hint}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40"></div>
                <div className="absolute bottom-6 left-0 w-full text-center">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-white/80 font-spartan">{note.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Central Bottle Image with transparency to see notes behind it */}
        <div className="relative z-30 transform transition-all duration-1000 hover:scale-105 animate-in zoom-in-95 fade-in duration-1000 delay-300">
          <div className="absolute inset-0 bg-primary/25 blur-[100px] -z-10 rounded-full scale-90"></div>
          <div className="relative w-[300px] h-[450px] md:w-[450px] md:h-[550px]">
            <Image
              src={heroImage?.imageUrl || "https://picsum.photos/seed/maroma-you/600/800"}
              alt="Maroma Signature Bottle"
              fill
              className="object-contain opacity-70 transition-opacity drop-shadow-2xl"
              priority
              data-ai-hint="perfume bottle"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 z-20 text-center mt-20 max-w-3xl animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-500">
        <h2 className="text-4xl md:text-6xl font-headline mb-4 tracking-tight">I am Sensual</h2>
        <p className="text-xs md:text-sm uppercase tracking-[0.4em] text-secondary/80 mb-8 font-spartan font-bold italic">eau de parfum</p>
        
        <div className="space-y-8">
          <p className="text-xl md:text-2xl text-muted-foreground/80 font-headline italic leading-relaxed max-w-2xl mx-auto">
            "An evening fragrance for the cooler season, crafted to express your gentle strength and captivating sensuality."
          </p>
          <div className="pt-6">
            <Link href="/perfumes">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-none px-16 h-16 uppercase tracking-[0.2em] text-[10px] font-bold shadow-xl transition-all hover:tracking-[0.3em]">
                Begin The Discovery
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
