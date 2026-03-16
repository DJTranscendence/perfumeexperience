
'use client';

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ScentDiscoveryScene } from "./ScentDiscoveryScene";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";

const BOTTLE_IMAGE_URL = "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Perfume%20bottle%20%2B%20quantity.png?alt=media&token=a78e8217-29c3-4fcc-8003-a33b2e647d14";

export function ScentExperienceHero() {
  const [selectedNote, setSelectedNote] = useState<{ label: string; description: string; url: string } | null>(null);
  const router = useRouter();

  return (
    <section id="discovery" className="relative w-full h-screen flex flex-col items-center bg-transparent pt-32 pb-16 overflow-hidden">
      
      {/* 1. Branding Header - Immersive and Clean */}
      <div className="container mx-auto px-4 z-40 text-center mb-8 animate-in fade-in slide-in-from-top-8 duration-1000">
        <h1 className="font-spartan text-[18px] md:text-[20px] uppercase tracking-[0.6em] text-foreground/50 mb-4 font-bold leading-relaxed">
          Your Perfume Experience <br /> Starts Here
        </h1>
      </div>

      {/* 2. Main Visual Area */}
      <div className="relative w-full flex-1 flex items-center justify-center min-h-[500px]">
        
        {/* Three.js Discovery Scene */}
        <div className="absolute inset-0 z-10 animate-in fade-in slide-in-from-bottom-32 duration-1000">
          <ScentDiscoveryScene onSelectNote={(note) => setSelectedNote(note)} />
        </div>

        {/* Central Perfume Bottle */}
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

      {/* Full-Screen Olfactory Discovery Modal - 3s MAGICAL TRANSITION */}
      <Dialog open={!!selectedNote} onOpenChange={(open) => !open && setSelectedNote(null)}>
        <DialogContent className="fixed inset-0 z-[200] w-screen h-screen max-w-none m-0 p-0 border-none bg-[#F9F5ED] rounded-none !translate-x-0 !translate-y-0 !left-0 !top-0 overflow-hidden animate-in fade-in zoom-in-95 duration-[3000ms] ease-in-out shadow-none">
          {/* Custom Close Button */}
          <button 
            onClick={() => setSelectedNote(null)}
            className="absolute right-12 top-12 z-[210] text-secondary/40 hover:text-secondary transition-colors"
          >
            <X className="w-8 h-8" />
          </button>

          <div className="flex flex-col h-full overflow-y-auto">
            {/* Immersive Top Visual Section (65% height) */}
            <div className="relative w-full h-[65vh] bg-muted overflow-hidden shrink-0">
              {selectedNote?.url && (
                <Image 
                  src={selectedNote.url} 
                  alt={selectedNote.label} 
                  fill 
                  className="object-cover animate-in fade-in zoom-in-110 duration-[4000ms] ease-out"
                  priority
                />
              )}
              {/* Ultra-soft atmospheric fade */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#F9F5ED] via-[#F9F5ED]/40 to-transparent"></div>
            </div>
            
            {/* Information Section */}
            <div className="flex-1 px-8 md:px-24 pb-24 -mt-32 relative z-10 flex flex-col items-center max-w-7xl mx-auto">
              {/* Note Label in a small rounded frame for readability */}
              <div className="animate-in fade-in slide-in-from-bottom-4 delay-[1000ms] duration-[1500ms] mb-12">
                <div className="bg-white/20 backdrop-blur-md px-6 py-2 rounded-full border border-white/10">
                  <span className="text-[11px] uppercase tracking-[0.6em] font-bold text-primary block text-center">
                    The Essence Of
                  </span>
                </div>
              </div>

              {/* Note Title */}
              <h2 className="text-4xl md:text-6xl font-headline text-secondary mb-12 text-center leading-[0.8] tracking-tighter lowercase animate-in fade-in slide-in-from-bottom-8 delay-[1500ms] duration-[1500ms]">
                {selectedNote?.label}
              </h2>

              {/* Note Description */}
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed italic text-center font-headline max-w-2xl mx-auto mb-20 animate-in fade-in slide-in-from-bottom-12 delay-[2000ms] duration-[1500ms]">
                "{selectedNote?.description}"
              </p>
              
              {/* CTA Question */}
              <div className="mb-12 text-center animate-in fade-in slide-in-from-bottom-4 delay-[2500ms] duration-1000">
                <p className="text-[11px] uppercase tracking-[0.5em] font-bold text-secondary/60">
                  Experience the curated collection
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-8 w-full max-w-2xl justify-center animate-in fade-in slide-in-from-bottom-8 delay-[2800ms] duration-1000">
                <button 
                  className="rounded-full border-2 border-primary/30 text-primary hover:bg-primary/5 uppercase tracking-[0.4em] text-[10px] font-bold px-12 h-16 transition-all active:scale-95"
                  onClick={() => setSelectedNote(null)}
                >
                  Continue Journey
                </button>
                <button 
                  className="rounded-full bg-secondary hover:bg-secondary/90 text-white uppercase tracking-[0.4em] text-[10px] font-bold px-12 h-16 transition-all active:scale-95 shadow-2xl"
                  onClick={() => {
                    if (selectedNote) {
                      router.push(`/perfumes?search=${encodeURIComponent(selectedNote.label)}`);
                      setSelectedNote(null);
                    }
                  }}
                >
                  View Collection
                </button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
