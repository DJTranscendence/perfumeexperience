
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import AutoScroll from "embla-carousel-auto-scroll";

const scentNotes = [
  { id: 1, name: "100% Natural", url: "", description: "Pure botanical essences harvested with respect for the earth, offering an unadulterated olfactory connection to nature." },
  { id: 2, name: "Citrus & Fresh", url: "", description: "Bright, zesty accords that awaken the senses with sparkling clarity and a vibrant, energetic opening." },
  { id: 3, name: "Floral", url: "", description: "A sophisticated bouquet of delicate blooms, from velvet roses to heady jasmine, capturing the heart of romance." },
  { id: 4, name: "Fresh & Herbal", url: "", description: "Crisp, green notes reminiscent of dew-kissed gardens and wild herbs, providing a sense of revitalization." },
  { id: 5, name: "Fruity", url: "", description: "Succulent, sun-ripened notes that add a playful and vibrant energy to the fragrance's complexity." },
  { id: 6, name: "Spicy & Resinous", url: "", description: "Deep, exotic warmth with hints of ancient spices and golden resins that create a mysterious and rich trail." },
  { id: 7, name: "Sweet", url: "", description: "A gentle, gourmand touch that provides a comforting and soft embrace, adding layers of approachable elegance." },
  { id: 8, name: "Sweet & Warm", url: "", description: "The cozy intersection of honeyed sweetness and solar warmth, evoking the feeling of golden afternoon light." },
  { id: 9, name: "Warm", url: "", description: "Enveloping and solar notes that evoke the sun's gentle glow on bare skin, radiating comfort and depth." },
  { id: 10, name: "Woody & Earthy", url: "https://picsum.photos/seed/woody-earthy/600/600", description: "Grounded, noble woods and rich forest floors that anchor the spirit with an enduring and powerful resonance." },
];

// Duplicate tiles to ensure a seamless infinite loop
const repeatedScentNotes = [...scentNotes, ...scentNotes, ...scentNotes];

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
        
        {/* Interactive Auto-Scrolling Carousel Layer - Infinite Loop */}
        <div className="absolute inset-0 flex items-center z-10">
          <Carousel 
            className="w-full" 
            opts={{ 
              align: "center",
              loop: true,
              dragFree: true
            }}
            plugins={[
              AutoScroll({
                speed: 0.6,
                stopOnInteraction: false,
                stopOnMouseEnter: true,
              })
            ]}
          >
            <CarouselContent className="-ml-8">
              {repeatedScentNotes.map((note, index) => (
                <CarouselItem key={`${note.id}-${index}`} className="pl-8 basis-auto">
                  <Dialog>
                    <DialogTrigger asChild>
                      <div 
                        className="relative w-[78px] md:w-[110px] h-[240px] md:h-[302px] flex-shrink-0 overflow-hidden rounded-2xl shadow-xl bg-muted/20 border border-primary/5 cursor-pointer transition-all hover:scale-105 active:scale-95"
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
                        <div className="absolute bottom-4 left-0 w-full text-center px-1">
                          <span className="text-[9px] md:text-[11px] uppercase tracking-[0.2em] text-foreground/60 font-spartan font-bold leading-tight block">
                            {note.name}
                          </span>
                        </div>
                      </div>
                    </DialogTrigger>
                    <DialogContent className="rounded-none border-primary/20 bg-background/95 backdrop-blur-md">
                      <DialogHeader>
                        <span className="text-xs uppercase tracking-[0.3em] text-secondary mb-2 block">Olfactory Character</span>
                        <DialogTitle className="font-headline text-3xl mb-4">{note.name}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <p className="text-lg italic font-headline text-muted-foreground leading-relaxed">
                          {note.description}
                        </p>
                        <div className="h-[1px] w-12 bg-primary/30"></div>
                        <p className="text-xs uppercase tracking-widest text-foreground/60 font-spartan">
                          Part of the Maroma Sensory DNA
                        </p>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        {/* Central Perfume Bottle Overlay - 70% opacity, lowered, increased size */}
        <div className="relative z-30 transform translate-y-28 transition-all duration-1000 animate-in zoom-in-95 fade-in duration-1000 delay-500 pointer-events-none">
          <div className="absolute inset-0 bg-primary/5 blur-[100px] -z-10 rounded-full"></div>
          
          <div className="relative w-[210px] h-[322px] md:w-[308px] md:h-[400px] opacity-70">
            <Image 
              src={BOTTLE_IMAGE_URL} 
              alt="Maroma Essence" 
              fill 
              className="object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.1)]" 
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
