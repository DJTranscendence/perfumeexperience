import { Header } from "@/components/layout/Header";
import { ScentExperienceHero } from "@/components/home/ScentExperienceHero";
import { perfumes } from "@/data/perfumes";
import { PerfumeCard } from "@/components/perfumes/PerfumeCard";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <ScentExperienceHero />

        <section className="py-24 container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-sm uppercase tracking-[0.3em] text-secondary mb-4 block">Our Heritage</span>
            <h2 className="text-4xl md:text-5xl font-headline mb-8">Crafting Nature into Art</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Maroma is dedicated to creating scents that are both sophisticated and natural. 
              Our perfumes are complex journeys, balanced with the wisdom of tradition 
              and the purity of nature's finest botanicals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {perfumes.slice(0, 4).map((perfume) => (
              <PerfumeCard key={perfume.id} perfume={perfume} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link href="/perfumes">
              <Button variant="outline" size="lg" className="rounded-none border-primary text-primary hover:bg-primary hover:text-white px-12 uppercase tracking-widest text-xs">
                Browse Full Catalog
              </Button>
            </Link>
          </div>
        </section>

        <section className="py-24 bg-white/40 border-y">
          <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-square max-w-lg mx-auto w-full">
              <div className="absolute inset-0 translate-x-4 translate-y-4 border-2 border-primary/20 -z-10"></div>
              <Image 
                src="https://picsum.photos/seed/profile-cta/800/800" 
                alt="Maroma YOU Experience" 
                fill
                className="object-cover shadow-2xl"
                data-ai-hint="perfume profile"
              />
            </div>
            <div>
              <span className="text-sm uppercase tracking-[0.3em] text-secondary mb-4 block">Maroma YOU</span>
              <h2 className="text-4xl md:text-5xl font-headline mb-8">Discover Your Scent DNA</h2>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                Everyone's olfactory preference is unique. Our Maroma YOU builder uses advanced AI 
                to analyze your preferences across four core dimensions, crafting a personalized 
                fragrance profile that is distinctly yours.
              </p>
              <Link href="/profile">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-none px-12 uppercase tracking-widest text-xs h-14">
                  Build Your Profile
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-24 container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-3xl font-headline mb-6">Join the Sensory Circle</h3>
            <p className="text-muted-foreground mb-8">Receive updates on new collection launches and olfactory insights.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <input 
                type="email" 
                placeholder="Your Email Address" 
                className="bg-transparent border-b-2 border-primary px-4 py-3 outline-none min-w-[300px] text-lg font-headline italic"
              />
              <Button className="bg-secondary hover:bg-secondary/90 text-white rounded-none px-10 uppercase tracking-widest text-xs">
                Subscribe
              </Button>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-primary text-white py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8 text-sm uppercase tracking-widest">
          <p>© 2024 Maroma Perfumes. All Rights Reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:opacity-70">Privacy</Link>
            <Link href="#" className="hover:opacity-70">Sustainability</Link>
            <Link href="#" className="hover:opacity-70">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
