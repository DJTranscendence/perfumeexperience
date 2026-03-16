
'use client';

import { useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { ScentExperienceHero } from "@/components/home/ScentExperienceHero";
import { DiscoveryPathways } from "@/components/home/DiscoveryPathways";

export default function Home() {
  useEffect(() => {
    // Smoothly scroll to the discovery interactive section on mount
    // Adjusted offset to ensure the section is well-framed with breathing room for the bottom buttons
    const timer = setTimeout(() => {
      const element = document.getElementById('discovery');
      if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 1000); // Slight delay increase to ensure layout is stable
    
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
