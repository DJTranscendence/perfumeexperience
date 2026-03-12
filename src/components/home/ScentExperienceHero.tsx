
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
    <section className="relative w-full h-screen flex flex-col items-center bg-[#F9F5ED] pt-32 pb-16 overflow-hidden">
      
      {/* 1. Discovery Mode Branding */}
      <div className={cn(
        "container mx-auto px-4 z-40 text-center mb-8 transition-all duration-1000",
        isDiscoveryMode ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-8 pointer-events-none"
      )}>
        <h1 className="font-spartan text-[10px] md:text-xs uppercase tracking-[0.5em] text-foreground/60 mb-4 font-bold">
          Your Fragrance Experience Starts Here
        </h1>
        <div className="w-16 h-[1px] bg-primary/30 mx-auto"></div>
      </div>

      {/* 2. Main Visual Area */}
      <div className="relative w-full flex-1 flex items-center justify-center min-h-[500px]">
        
        {/* Three.js Discovery Scene */}
        <div className={cn(
          "absolute inset-0 transition-opacity duration-1000",
          isDiscoveryMode ? "opacity-100" : "opacity-0 pointer-events-none"
        )}>
          <ScentDiscoveryScene onSelectNote={(note) => setSelectedNote(note)} />
        </div>

        {/* Central Perfume Bottle - Fixed Anchor */}
        <div className="relative z-30 flex items-center justify-center pointer-events-none transition-all duration-1000">
          <div style={{ filter: 'drop-shadow(0 80px 160px rgba(0,0,0,0.1))' }}>
            <div className="absolute inset-0 bg-primary/5 blur-[200px] -z-10 rounded-full scale-125"></div>
            {/* Bottle scale maintained at 65% (approx 273px width base) */}
            <div className="relative w-[195px] h-[312px] md:w-[273px] md:h-[440px] animate-in zoom-in-95 fade-in duration-1000">
              <Image 
                src={BOTTLE_IMAGE_URL} 
                alt="Maroma Essence" 
                fill 
                sizes="(max-width: 768px) 195px, 273px"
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

        {/* Entry Buttons Overlay - Symmetrical Left/Right Layout */}
        {!isDiscoveryMode && (
          <div className="absolute inset-0 z-50 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-32 px-4 animate-in fade-in duration-1000">
            <Button 
              onClick={() => setIsDiscoveryMode(true)}
              className="w-full max-w-[320px] h-20 rounded-full bg-[#F2EFE1]/90 backdrop-blur-xl border border-white/40 text-[#1A1A1A] hover:bg-[#F2EFE1] transition-all uppercase tracking-[0.3em] text-[10px] font-bold shadow-2xl"
            >
              Find Your Fragrance
            </Button>
            <div className="w-px h-12 bg-primary/20 hidden md:block"></div>
            <Link href="/signature" className="w-full max-w-[320px]">
              <Button 
                className="w-full h-20 rounded-full bg-[#5E5E5A]/95 backdrop-blur-xl border border-white/10 text-white hover:bg-[#4A4A46] transition-all uppercase tracking-[0.3em] text-[10px] font-bold shadow-2xl"
              >
                Create Your Signature Fragrance
              </Button>
            </Link>
          </div>
        )}
      </div>

      {/* 3. Discovery Callouts */}
      <div className={cn(
        "container mx-auto px-4 z-40 text-center mt-32 max-w-3xl transition-all duration-1000",
        isDiscoveryMode ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12 pointer-events-none"
      )}>
        <h2 className="text-6xl md:text-8xl font-headline mb-4 tracking-tight text-secondary">I am Sensual</h2>
        <p className="text-[10px] md:text-xs uppercase tracking-[0.6em] text-secondary/60 mb-12 font-spartan font-bold italic">eau de parfum</p>
        
        <div className="pt-4">
          <Link href="/perfumes">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-secondary rounded-full px-20 h-16 uppercase tracking-[0.4em] text-[10px] font-bold shadow-2xl transition-all hover:scale-105">
              Browse The Collection
            </Button>
          </Link>
        </div>
      </div>

      {/* Olfactory Discovery Modal */}
      <Dialog open={!!selectedNote} onOpenChange={(open) => !open && setSelectedNote(null)}>
        <DialogContent className="max-w-md rounded-none border-primary/20 bg-background/95 backdrop-blur-xl">
          <DialogHeader className="text-center pt-8">
            <span className="text-xs uppercase tracking-[0.3em] text-secondary mb-2 block">Olfactory Note</span>
            <DialogTitle className="text-4xl font-headline mb-4">{selectedNote?.label}</DialogTitle>
            <DialogDescription className="text-lg text-muted-foreground leading-relaxed italic">
              "{selectedNote?.description}"
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-8 text-center border-t border-primary/10 mt-8">
            <p className="text-xs uppercase tracking-[0.2em] font-bold text-foreground">
              Explore fragrances with this essence?
            </p>
          </div>

          <DialogFooter className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-center pt-4">
            <Button 
              variant="outline" 
              className="rounded-full border-primary text-primary hover:bg-primary/5 uppercase tracking-widest text-xs px-8 h-12"
              onClick={() => setSelectedNote(null)}
            >
              Keep Exploring
            </Button>
            <Button 
              className="rounded-full bg-secondary hover:bg-secondary/90 text-white uppercase tracking-widest text-xs px-8 h-12 font-bold"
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
