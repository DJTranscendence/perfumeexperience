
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
  const bottleImage = placeholderData.placeholderImages.find(img => img.id === "maroma-you-bottle");

  return (
    <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-[#F2EFE9] pt-20 pb-12">
      <div className="container mx-auto px-4 z-20 text-center mb-12">
        <h1 className="font-spartan text-xl md:text-2xl uppercase tracking-[0.4em] text-foreground/80 mb-2">
          Start Your Perfume Experience Here
        </h1>
        <div className="w-16 h-[2px] bg-primary mx-auto"></div>
      </div>

      <div className="relative w-full max-w-5xl mx-auto flex items-center justify-center h-[500px]">
        {/* Scrolling Background */}
        <div className="absolute inset-0 flex items-center overflow-hidden opacity-90">
          <div className="flex animate-infinite-scroll gap-4 whitespace-nowrap py-10">
            {[...scentNotes, ...scentNotes].map((note, idx) => (
              <div 
                key={`${note.id}-${idx}`} 
                className="relative w-[120px] md:w-[180px] h-[400px] flex-shrink-0 overflow-hidden shadow-sm"
              >
                <Image
                  src={note.url}
                  alt={note.name}
                  fill
                  className="object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-500"
                  data-ai-hint={note.hint}
                />
                <div className="absolute inset-0 bg-black/10"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Central Bottle */}
        <div className="relative z-30 transform transition-transform duration-700 hover:scale-105">
          <div className="absolute inset-0 bg-primary/20 blur-3xl -z-10 rounded-full scale-75"></div>
          <div className="relative w-[280px] h-[400px] md:w-[350px] md:h-[500px]">
            <Image
              src={bottleImage?.imageUrl || "https://picsum.photos/seed/maroma-you/600/800"}
              alt="Maroma You Perfume Bottle"
              fill
              className="object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.3)]"
              priority
              data-ai-hint={bottleImage?.imageHint || "perfume bottle"}
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 z-20 text-center mt-12 max-w-2xl">
        <h2 className="text-3xl md:text-5xl font-headline mb-4">I am Sensual</h2>
        <p className="text-sm md:text-md uppercase tracking-[0.3em] text-secondary mb-6">eau de parfum</p>
        
        <div className="space-y-6">
          <p className="text-lg text-muted-foreground italic leading-relaxed">
            An evening fragrance for the cooler season, perfect for expressing your gentle strength and sensuality. Rich and captivating, with a vibrant, spicy pyramid.
          </p>
          <div className="pt-4">
            <Link href="/perfumes">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-none px-12 h-14 uppercase tracking-widest text-xs font-bold">
                Begin The Discovery
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
