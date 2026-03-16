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
import { X } from "lucide-react";

const BOTTLE_IMAGE_URL = "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Perfume%20bottle%20%2B%20quantity.png?alt=media&token=a78e8217-29c3-4fcc-8003-a33b2e647d14";

export function ScentExperienceHero() {
  const [selectedNote, setSelectedNote] = useState<{ label: string; description: string; url: string } | null>(null);
  const router = useRouter();

  return (
    <section id="discovery" className="relative w-full h-screen flex flex-col items-center bg-transparent pt-32 pb-16 overflow-hidden">
      
      {/* 1. Branding Header - Scrolls in */}
      <div className="container mx-auto px-4 z-40 text-center mb-8 animate-in fade-in slide-in-from-top-8 duration-1000">
        <h1 className="font-spartan text-[20px] md:text-[22px] uppercase tracking-[0.5em] text-foreground/60 mb-4 font-bold leading-relaxed">
          Your Perfume Experience <br /> Starts Here
        </h1>
        <div className="w-16 h-[1px] bg-primary/30 mx-auto"></div>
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

      {/* Olfactory Discovery Modal - Overhauled for high-fidelity sensory design */}
      <Dialog open={!!selectedNote} onOpenChange={(open) => !open && setSelectedNote(null)}>
        <DialogContent className="max-w-[95vw] md:max-w-[600px] rounded-none border-none bg-[#F9F5ED] p-0 overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
          {/* Custom Close Button */}
          <button 
            onClick={() => setSelectedNote(null)}
            className="absolute right-6 top-6 z-50 text-secondary/40 hover:text-secondary transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Top Visual Header */}
          <div className="relative w-full aspect-[4/3] bg-muted overflow-hidden">
            {selectedNote?.url && (
              <Image 
                src={selectedNote.url} 
                alt={selectedNote.label} 
                fill 
                className="object-cover"
              />
            )}
            {/* Soft Fog Overlay at bottom of image */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#F9F5ED] via-transparent to-transparent opacity-100"></div>
          </div>
          
          <div className="px-10 pb-12 -mt-16 relative z-10 flex flex-col items-center">
            {/* Note Label */}
            <span className="text-[11px] uppercase tracking-[0.4em] font-bold text-secondary/60 mb-6 block text-center">
              Olfactory Note
            </span>

            {/* Note Title */}
            <h2 className="text-6xl md:text-7xl font-headline text-secondary mb-6 text-center leading-tight">
              {selectedNote?.label}
            </h2>

            {/* Note Description */}
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed italic text-center font-headline px-4 mb-10">
              "{selectedNote?.description}"
            </p>
            
            {/* Divider Line */}
            <div className="w-full max-w-[280px] h-[1px] bg-primary/20 mb-10" />

            {/* CTA Question */}
            <div className="mb-10 text-center">
              <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-secondary">
                Explore fragrances with this essence?
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 w-full justify-center">
              <Button 
                variant="outline" 
                className="rounded-full border-2 border-primary text-primary hover:bg-primary/5 uppercase tracking-[0.3em] text-[10px] font-bold px-10 h-16 transition-all active:scale-95"
                onClick={() => setSelectedNote(null)}
              >
                Keep Exploring
              </Button>
              <Button 
                className="rounded-full bg-secondary hover:bg-secondary/90 text-white uppercase tracking-[0.3em] text-[10px] font-bold px-10 h-16 transition-all active:scale-95 shadow-xl"
                onClick={() => {
                  if (selectedNote) {
                    router.push(`/perfumes?search=${encodeURIComponent(selectedNote.label)}`);
                    setSelectedNote(null);
                  }
                }}
              >
                View Collection
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}