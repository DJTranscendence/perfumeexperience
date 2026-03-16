
'use client';

import Link from "next/link";
import { Sparkles, SearchCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * @fileOverview DiscoveryPathways component
 * Provides a clear, elegant navigation choice for users to enter either the Intuition or Note selection flows.
 */

export function DiscoveryPathways() {
  return (
    <section className="relative pt-32 pb-48 bg-background overflow-hidden border-t border-primary/10">
      {/* Decorative Sensory Background Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full -translate-x-32 -translate-y-32 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full translate-x-32 translate-y-32 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-24 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <span className="text-[10px] uppercase tracking-[0.6em] text-primary font-bold mb-4 block">Discovery Protocol</span>
          <h2 className="text-5xl md:text-6xl font-headline mb-6 text-secondary">Find Your Perfect Scent</h2>
          <div className="w-12 h-[1px] bg-primary/30 mx-auto mb-8" />
          <p className="text-muted-foreground italic leading-relaxed text-lg">
            "Fragrance is personal. Choose the path that resonates with your spirit."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* PATH 1: THE INTUITION SELECTOR */}
          <div className="group relative flex flex-col justify-between bg-white/50 backdrop-blur-md border border-primary/10 p-12 md:p-16 rounded-none shadow-xl shadow-primary/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:border-primary/20 animate-in fade-in slide-in-from-left-12 duration-1000">
            <div className="mb-12">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform duration-500">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-4xl font-headline mb-6 text-secondary tracking-tight">The Intuition Selector</h3>
              <p className="text-muted-foreground text-lg leading-relaxed italic mb-8">
                "Discover by feeling. Let your sensory profile guide you through our intuitive laboratory to reveal your ideal fragrance profile."
              </p>
              <ul className="space-y-3 text-[10px] uppercase tracking-widest font-bold text-secondary/60">
                <li className="flex items-center gap-3">
                  <div className="w-1 h-1 bg-primary rounded-full" />
                  Sensory Profile Analysis
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1 h-1 bg-primary rounded-full" />
                  Emotional Resonance
                </li>
              </ul>
            </div>
            
            <Link href="/profile">
              <Button className="w-full h-16 bg-primary hover:bg-primary/90 text-white rounded-none uppercase tracking-[0.3em] text-[10px] font-bold shadow-lg transition-all">
                Enter Intuition Lab
                <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          {/* PATH 2: THE NOTE SELECTOR */}
          <div className="group relative flex flex-col justify-between bg-secondary text-white p-12 md:p-16 rounded-none shadow-2xl shadow-secondary/20 transition-all duration-500 hover:-translate-y-2 animate-in fade-in slide-in-from-right-12 duration-1000">
            <div className="mb-12">
              <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform duration-500">
                <SearchCheck className="w-6 h-6" />
              </div>
              <h3 className="text-4xl font-headline mb-6 tracking-tight">The Note Selector</h3>
              <p className="text-white/60 text-lg leading-relaxed italic mb-8">
                "Explore the architecture of scent. Filter our collection by individual notes, desired moods, and seasons to find your signature match."
              </p>
              <ul className="space-y-3 text-[10px] uppercase tracking-widest font-bold text-white/40">
                <li className="flex items-center gap-3">
                  <div className="w-1 h-1 bg-primary rounded-full" />
                  Note Family Architecture
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1 h-1 bg-primary rounded-full" />
                  Curated Catalog Filter
                </li>
              </ul>
            </div>

            <Link href="/#discovery">
              <Button className="w-full h-16 bg-white text-secondary hover:bg-white/90 rounded-none uppercase tracking-[0.3em] text-[10px] font-bold shadow-lg transition-all">
                Explore Collection
                <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
