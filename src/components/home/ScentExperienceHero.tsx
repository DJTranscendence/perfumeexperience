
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
import { cn } from "@/lib/utils";

const BOTTLE_IMAGE_URL = "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Perfume%20bottle%20%2B%20quantity.png?alt=media&token=a78e8217-29c3-4fcc-8003-a33b2e647d14";

export function ScentExperienceHero() {
  const [isDiscoveryMode, setIsDiscoveryMode] = useState(false);
  const [selectedNote, setSelectedNote] = useState<{ label: string; description: string } | null>(null);
  const router = useRouter();

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center bg-[#F9F5ED] pt-32 pb-16 overflow-hidden">
      
      {/* 1. Subtle Header Text (Visible in Discovery Mode) */}
      <div className={cn(
        "container mx-auto px-4 z-40 text-center mb-8 transition-all duration-1000",
        isDiscoveryMode ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-8 pointer-events-none"
      )}>
        <h1 className="font-spartan text-sm md:text-base uppercase tracking-[0.4em] text-foreground/60 mb-4 font-bold">
          Your Perfume Experience Starts Here
        </h1>
        <div className="w-16 h-[1px] bg-primary/30 mx-auto"></div>
      </div>

      {/* 2. WebGL Discovery Area */}
      <div className="relative w-full flex-1 flex items-center justify-center min-h-[600px]">
        
        {/* Three.js Background Engine (Fades in when Discovery Mode is active) */}
        <div className={cn(
          "absolute inset-0 transition-opacity duration-1000",
          isDiscoveryMode ? "opacity-100" : "opacity-0 pointer-events-none"
        )}>
          <ScentDiscoveryScene onSelectNote={(note) => setSelectedNote(note)} />
        </div>

        {/* Central Perfume Bottle Container */}
        <div 
          className="relative z-30 transition-all duration-1000 animate-in zoom-in-95 fade-in duration-1000 pointer-events-none flex items-center justify-center"
          style={{ 
            transform: isDiscoveryMode ? 'translateY(110px)' : 'translateY(0)',
          }}
        >
          <div style={{ filter: 'drop-shadow(0 80px 160px rgba(0,0,0,0.15))' }}>
            <div className="absolute inset-0 bg-primary/5 blur-[200px] -z-10 rounded-full scale-125"></div>
            <div className="relative w-[320px] h-[500px] md:w-[462px] md:h-[605px]">
              <Image 
                src={BOTTLE_IMAGE_URL} 
                alt="Maroma Essence" 
                fill 
                sizes="(max-width: 768px) 320px, 462px"
                className="object-contain"
                style={{
                  WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 40%, rgba(0,0,0,0.7) 40%, rgba(0,0,0,0.7) 100%)',
                  maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 40%, rgba(0,0,0,0.7) 40%, rgba(0,0,0,0.7) 100%)',
                }}
                priority 
              />
            </div>
          </div>
        </div>

        {/* Initial Entry Buttons */}
        {!isDiscoveryMode && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-6 px-4">
            <Button 
              onClick={() => setIsDiscoveryMode(true)}
              className="w-full max-w-sm h-16 rounded-full bg-white/20 backdrop-blur-xl border border-white/40 text-foreground hover:bg-white/30 transition-all uppercase tracking-[0.3em] text-xs font-bold shadow-xl"
            >
              Find Your Perfect Fragrance
            </Button>
            <Link href="/signature" className="w-full max-w-sm">
              <Button 
                className="w-full h-16 rounded-full bg-secondary/80 backdrop-blur-xl border border-secondary/40 text-white hover:bg-secondary transition-all uppercase tracking-[0.3em] text-xs font-bold shadow-xl"
              >
                Create Your Signature Fragrance
              </Button>
            </Link>
          </div>
        )}
      </div>

      {/* 3. Hero CTA Content (Visible in Discovery Mode) */}
      <div className={cn(
        "container mx-auto px-4 z-40 text-center mt-32 max-w-3xl transition-all duration-1000",
        isDiscoveryMode ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12 pointer-events-none"
      )}>
        <h2 className="text-6xl md:text-8xl font-headline mb-4 tracking-tight">I am Sensual</h2>
        <p className="text-xs md:text-sm uppercase tracking-[0.6em] text-secondary/80 mb-12 font-spartan font-bold italic">eau de parfum</p>
        
        <div className="pt-4">
          <Link href="/perfumes">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-secondary rounded-full px-20 h-16 uppercase tracking-[0.4em] text-[10px] font-bold shadow-2xl transition-all hover:scale-105 active:scale-95">
              Browse The Collection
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
