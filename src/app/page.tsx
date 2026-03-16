
'use client';

import { useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { ScentExperienceHero } from "@/components/home/ScentExperienceHero";
import { DiscoveryPathways } from "@/components/home/DiscoveryPathways";

export default function Home() {
  useEffect(() => {
    // Smoothly scroll to the discovery interactive section on mount
    // Using window.scrollTo with an offset for perfect framing and breathing room
    const timer = setTimeout(() => {
      const element = document.getElementById('discovery');
      if (element) {
        const headerOffset = 100;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-transparent overflow-hidden">
      <Header />
      <main>
        <ScentExperienceHero />
        <DiscoveryPathways />
      </main>
      <footer className="bg-primary/90 backdrop-blur-sm text-secondary py-12 border-t border-primary/10">
        <div className="container mx-auto px-4 text-center">
          <div className="w-16 h-[1px] bg-secondary/20 mx-auto mb-8" />
          <p className="text-[10px] uppercase tracking-[0.5em] font-bold">
            © 2024 Maroma Perfumes • Sensory Excellence
          </p>
        </div>
      </footer>
    </div>
  );
}
