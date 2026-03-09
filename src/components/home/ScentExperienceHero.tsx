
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
  { id: 10, name: "Woody & Earthy", url: "", description: "Grounded, noble woods and rich forest floors that anchor the spirit with an enduring and powerful resonance." },
];

// Duplicate tiles for seamless loop
const repeatedScentNotes = [...scentNotes, ...scentNotes, ...scentNotes];

const BOTTLE_IMAGE_URL = "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Perfume%20bottle%20%2B%20quantity.png?alt=media&token=a78e8217-29c3-4fcc-8003-a33b2e647d14";

export function ScentExperienceHero() {
  return (
    <section className="relative w-full min-h-screen flex flex-col items-center bg-[#F9F5ED] pt-32 pb-16 overflow-hidden [perspective:1200px]">
      {/* 1. Header Text */}
      <div className="container mx-auto px-4 z-40 text-center mb-16 animate-in fade-in slide-in-from-top-4 duration-1000">
        <h1 className="font-spartan text-lg md:text-xl uppercase tracking-[0.6em] text-foreground/80 mb-4 font-bold">
          Start Your Perfume Experience Here
        </h1>
        <div className="w-24 h-[1px] bg-primary/40 mx-auto"></div>
      </div>

      {/* 2. Main Sensory Visual Area - 3D Perspective Container */}
      <div className="relative w-full max-w-[1400px] mx-auto flex items-center justify-center flex-1 min-h-[600px] [transform-style:preserve-3d]">
        
        {/* Aggressive 3D Loop Layer */}
        <div className="absolute inset-0 flex items-center z-10 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)] [transform-style:preserve-3d]">
          <Carousel 
            className="w-full [transform-style:preserve-3d] [&>div]:overflow-visible [&>div]:[transform-style:preserve-3d]" 
            opts={{ 
              align: "center",
              loop: true,
              dragFree: true
            }}
            plugins={[
              AutoScroll({
                speed: 0.36,
                stopOnInteraction: false,
                stopOnMouseEnter: true,
              })
            ]}
          >
            <CarouselContent className="flex gap-0 [transform-style:preserve-3d] ml-0">
              {repeatedScentNotes.map((note, index) => (
                <CarouselItem 
                  key={`${note.id}-${index}`} 
                  className="basis-auto flex-none px-6 [transform-style:preserve-3d]"
                >
                  <Dialog>
                    <DialogTrigger asChild>
                      <div 
                        className="relative w-[340px] md:w-[620px] h-[350px] md:h-[480px] flex-shrink-0 overflow-hidden rounded-2xl shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)] bg-white/40 border border-primary/5 cursor-pointer transition-all duration-1000 hover:scale-105 active:scale-95"
                        style={{
                          transform: 'translateZ(-600px) rotateY(40deg)',
                          transformStyle: 'preserve-3d'
                        }}
                      >
                        {note.url && (
                          <Image
                            src={note.url}
                            alt={note.name}
                            fill
                            className="object-cover grayscale-[0.2] brightness-90"
                            data-ai-hint="perfume ingredient"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/40"></div>
                        <div className="absolute bottom-12 left-0 w-full text-center px-6" style={{ transform: 'translateZ(50px)' }}>
                          <span className="text-[12px] md:text-[16px] uppercase tracking-[0.4em] text-foreground/90 font-spartan font-bold leading-tight block">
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

        {/* Central Perfume Bottle Overlay - 10% Size Increase & Perfectly Centered */}
        <div 
          className="relative z-30 transform translate-y-36 transition-all duration-1000 animate-in zoom-in-95 fade-in duration-1000 delay-500 pointer-events-none"
          style={{ transform: 'translateZ(250px) translateY(140px)' }}
        >
          <div className="absolute inset-0 bg-primary/5 blur-[180px] -z-10 rounded-full"></div>
          
          {/* Base MD size was 462x605. 10% increase = 508x665 */}
          <div className="relative w-[340px] h-[530px] md:w-[508px] md:h-[665px] opacity-70">
            <Image 
              src={BOTTLE_IMAGE_URL} 
              alt="Maroma Essence" 
              fill 
              className="object-contain drop-shadow-[0_60px_120px_rgba(0,0,0,0.3)]" 
              priority 
            />
          </div>
        </div>
      </div>

      {/* 3. Bottom Hero Content */}
      <div className="container mx-auto px-4 z-40 text-center mt-32 max-w-3xl animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-700">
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
