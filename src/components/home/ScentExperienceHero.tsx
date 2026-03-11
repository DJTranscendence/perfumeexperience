'use client';

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ScentDiscoveryScene } from "./ScentDiscoveryScene";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { useRouter } from "next/navigation";

const BOTTLE_IMAGE_URL = "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Perfume%20bottle%20%2B%20quantity.png?alt=media&token=a78e8217-29c3-4fcc-8003-a33b2e647d14";

export function ScentExperienceHero() {
  const [selectedNote, setSelectedNote] = useState<{ label: string; description: string } | null>(null);
  const router = useRouter();

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center bg-[#F9F5ED] pt-32 pb-16 overflow-hidden">
      {/* 1. Subtle Header Text */}
      <div className="container mx-auto px-4 z-40 text-center mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
        <h1 className="font-spartan text-sm md:text-base uppercase tracking-[0.4em] text-foreground/60 mb-4 font-bold">
          Your Perfume Experience Starts Here
        </h1>
        <div className="w-16 h-[1px] bg-primary/30 mx-auto"></div>
      </div>

      {/* 2. WebGL Discovery Area */}
      <div className="relative w-full flex-1 flex items-center justify-center min-h-[600px]">
        
        {/* Three.js Background Engine */}
        <ScentDiscoveryScene onSelectNote={(note) => setSelectedNote(note)} />

        {/* Central Perfume Bottle Container */}
        <div 
          className="relative z-30 transition-all duration-1000 animate-in zoom-in-95 fade-in duration-1000 pointer-events-none flex items-center justify-center"
          style={{ 
            transform: 'translateY(110px)',
          }}
        >
          {/* Shadow applied to parent to follow silhouette without translucent square artifact */}
          <div style={{ filter: 'drop-shadow(0 80px 160px rgba(0,0,0,0.25))' }}>
            {/* Subtle Ambient Glow */}
            <div className="absolute inset-0 bg-primary/10 blur-[200px] -z-10 rounded-full scale-125"></div>
            
            {/* Bottle Dimensions */}
            <div className="relative w-[320px] h-[500px] md:w-[462px] md:h-[605px]">
              <Image 
                src={BOTTLE_IMAGE_URL} 
                alt="Maroma Essence" 
                fill 
                sizes="(max-width: 768px) 320px, 462px"
                className="object-contain"
                style={{
                  // Hard cut at 40% ensures entire lid is solid before glass begins
                  WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 40%, rgba(0,0,0,0.7) 40%, rgba(0,0,0,0.7) 100%)',
                  maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 40%, rgba(0,0,0,0.7) 40%, rgba(0,0,0,0.7) 100%)',
                }}
                priority 
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Hero CTA Content */}
      <div className="container mx-auto px-4 z-40 text-center mt-32 max-w-3xl animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-700">
        <h2 className="text-6xl md:text-8xl font-headline mb-4 tracking-tight">I am Sensual</h2>
        <p className="text-xs md:text-sm uppercase tracking-[0.6em] text-secondary/80 mb-12 font-spartan font-bold italic">eau de parfum</p>
        
        <div className="pt-4">
          <Link href="/perfumes">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-secondary rounded-full px-20 h-16 uppercase tracking-[0.4em] text-[10px] font-bold shadow-2xl transition-all hover:scale-105 active:scale-95">
              Begin The Discovery
            </Button>
          </Link>
        </div>
      </div>

      {/* Discovery Modal */}
      <Dialog open={!!selectedNote} onOpenChange={(open) => !open && setSelectedNote(null)}>
        <DialogContent className="max-w-md rounded-none border-primary/20 bg-background/95 backdrop-blur-xl">
          <DialogHeader className="text-center pt-8">
            <span className="text-xs uppercase tracking-[0.3em] text-secondary mb-2 block">Olfactory Note</span>
            <DialogTitle className="text-4xl font-headline mb-4">{selectedNote?.label}</DialogTitle>
            <DialogDescription className="text-lg text-muted-foreground leading-relaxed italic">
              "{selectedNote?.description}"
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-8 text-center">
            <p className="text-sm uppercase tracking-[0.2em] font-bold text-foreground">
              Would you like to view perfumes with this note?
            </p>
          </div>

          <DialogFooter className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-center border-t border-primary/10 pt-8">
            <Button 
              variant="outline" 
              className="rounded-full border-primary text-primary hover:bg-primary/5 uppercase tracking-widest text-xs px-8 h-12"
              onClick={() => setSelectedNote(null)}
            >
              Keep Exploring
            </Button>
            <Button 
              className="rounded-full bg-primary hover:bg-primary/90 text-secondary uppercase tracking-widest text-xs px-8 h-12 font-bold"
              onClick={() => {
                if (selectedNote) {
                  router.push(`/perfumes?search=${encodeURIComponent(selectedNote.label)}`);
                  setSelectedNote(null);
                }
              }}
            >
              View Collection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
