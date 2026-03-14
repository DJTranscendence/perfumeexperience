import { Header } from "@/components/layout/Header";
import { ScentExperienceHero } from "@/components/home/ScentExperienceHero";

export default function Home() {
  return (
    <div className="min-h-screen bg-transparent overflow-hidden">
      <Header />
      <main>
        <ScentExperienceHero />
      </main>
      <footer className="bg-primary/90 backdrop-blur-sm text-secondary py-8 border-t border-primary/10">
        <div className="container mx-auto px-4 text-center">
          <p className="text-[10px] uppercase tracking-[0.5em] font-bold">
            © 2024 Maroma Perfumes • Sensory Excellence
          </p>
        </div>
      </footer>
    </div>
  );
}
