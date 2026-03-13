
'use client';

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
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
  const [selectedNote, setSelectedNote] = useState<{ label: string; description: string; url: string } | null>(null);
  const router = useRouter();

  return (
    <section className="relative w-full h-screen flex flex-col items-center bg-[#F9F5ED] pt-32 pb-16 overflow-hidden">
      
      {/* 1. Branding Header - Scrolls in */}
      <div className="container mx-auto px-4 z-40 text-center mb-8 animate-in fade-in slide-in-from-top-8 duration-1000">
        <h1 className="font-spartan text-[13px] md:text-[15px] uppercase tracking-[0.5em] text-foreground/60 mb-4 font-bold leading-relaxed">
          Your Perfume Experience <br /> Starts Here
        </h1>
        <div className="w-16 h-[1px] bg-primary/30 mx-auto"></div>
      </div>

      {/* 2. Main Visual Area */}
      <div className="relative w-full flex-1 flex items-center justify-center min-h-[500px]">
        
        {/* Three.js Discovery Scene - Scrolls in on load */}
        <div className="absolute inset-0 z-10 animate-in fade-in slide-in-from-bottom-32 duration-1000">
          <ScentDiscoveryScene onSelectNote={(note) => setSelectedNote(note)} />
        </div>

        {/* Central Perfume Bottle - Fixed Anchor and Always Visible */}
        <div className="relative z-30 flex items-center justify-center pointer-events-none transition-all duration-1000 animate-in fade-in zoom-in-95 delay-300">
          <div style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.12))' }}>
            <div className="absolute inset-0 bg-primary/5 blur-[200px] -z-10 rounded-full scale-125"></div>
            <div className="relative w-[234px] h-[375px] md:w-[273px] md:h-[440px]">
              <Image 
                src={BOTTLE_IMAGE_URL} 
                alt="Maroma Essence" 
                fill 
                sizes="(max-width: 768px) 234px, 273px"
                className="object-contain"
                style={{
                  WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 40%, rgba(0,0,0,0.82) 40%, rgba(0,0,0,0.82) 100%)',
                  maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 40%, rgba(0,0,0,0.82) 40%, rgba(0,0,0,0.82) 100%)',
                }}
                priority 
              />
            </div>
          </div>
        </div>

      </div>

      {/* 3. Hero Text - Scrolls in */}
      <div className="container mx-auto px-4 z-40 text-center mt-12 max-w-3xl animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
        <h2 className="text-6xl md:text-8xl font-headline mb-4 tracking-tight text-secondary">I am Sensual</h2>
        <p className="text-[10px] md:text-xs uppercase tracking-[0.6em] text-secondary/60 mb-12 font-spartan font-bold italic">eau de parfum</p>
      </div>

      {/* Olfactory Discovery Modal */}
      <Dialog open={!!selectedNote} onOpenChange={(open) => !open && setSelectedNote(null)}>
        <DialogContent className="max-w-md rounded-none border-primary/20 bg-background/95 backdrop-blur-xl p-0 overflow-hidden">
          <div className="relative w-full aspect-video bg-muted">
            {selectedNote?.url && (
              <Image 
                src={selectedNote.url} 
                alt={selectedNote.label} 
                fill 
                className="object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-background/95 to-transparent"></div>
          </div>
          
          <div className="px-8 pb-8 -mt-12 relative z-10">
            <DialogHeader className="text-center">
              <span className="text-xs uppercase tracking-[0.3em] text-secondary mb-2 block">Olfactory Note</span>
              <DialogTitle className="text-4xl font-headline mb-4">{selectedNote?.label}</DialogTitle>
              <DialogDescription className="text-lg text-muted-foreground leading-relaxed italic">
                "{selectedNote?.description}"
              </DialogDescription>
            </DialogHeader>
            
            <div className="py-6 text-center border-t border-primary/10 mt-6">
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-foreground">
                Explore fragrances with this essence?
              </p>
            </div>

            <DialogFooter className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-center pt-2">
              <Button 
                variant="outline" 
                className="rounded-full border-primary text-primary hover:bg-primary/5 uppercase tracking-widest text-[10px] px-8 h-12"
                onClick={() => setSelectedNote(null)}
              >
                Keep Exploring
              </Button>
              <Button 
                className="rounded-full bg-secondary hover:bg-secondary/90 text-white uppercase tracking-widest text-[10px] px-8 h-12 font-bold"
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
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
