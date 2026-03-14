"use client";

import { Header } from "@/components/layout/Header";
import { perfumes } from "@/data/perfumes";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ScentPanel } from "@/components/perfumes/ScentPanel";
import { ChevronLeft, Share2, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function PerfumeDetail() {
  const { id } = useParams();
  const router = useRouter();
  const perfume = perfumes.find(p => p.id === id);

  if (!perfume) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h1 className="text-4xl font-headline mb-4">Scent Not Found</h1>
        <Button onClick={() => router.push("/perfumes")}>Back to Catalog</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <Link 
          href="/perfumes" 
          className="inline-flex items-center text-sm uppercase tracking-widest text-muted-foreground hover:text-primary mb-12 transition-colors"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back to Discovery
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <div className="relative aspect-[3/4] bg-muted overflow-hidden rounded-2xl shadow-xl">
            <Image 
              src={perfume.imageUrl} 
              alt={perfume.name} 
              fill 
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
          
          <div className="flex flex-col justify-center">
            <div className="mb-8">
              <div className="flex gap-2 mb-4">
                {perfume.noteFamilies.map(f => (
                  <span key={f} className="text-xs uppercase tracking-widest font-bold text-secondary">{f}</span>
                ))}
              </div>
              <h1 className="text-5xl md:text-6xl font-headline mb-2">{perfume.name}</h1>
              <p className="text-xs uppercase tracking-[0.2em] font-bold text-primary/60 mb-4">{perfume.type}</p>
              <p className="text-2xl font-headline italic text-primary">{perfume.price}</p>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
              {perfume.description}
            </p>

            <div className="space-y-6 mb-12">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground mb-1">Evocative Discovery</h4>
                  <p className="text-sm">{perfume.occasion.join(", ")}</p>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground mb-1">Ideal Season</h4>
                  <p className="text-sm">{perfume.season.join(", ")}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link href={perfume.maromaUrl} target="_blank" className="flex-1">
                <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white rounded-none h-14 uppercase tracking-widest text-xs">
                  Experience on Maroma.com
                  <ExternalLink className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <div className="flex gap-4">
                <Button variant="outline" size="icon" className="h-14 w-14 rounded-none border-primary/20 text-primary">
                  <Share2 className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        <section className="mb-24">
          <ScentPanel 
            topNotes={perfume.topNotes} 
            heartNotes={perfume.heartNotes} 
            baseNotes={perfume.baseNotes} 
          />
        </section>

        <section className="border-t pt-24 pb-12">
          <h2 className="text-4xl font-headline text-center mb-16">Complementary Fragrances</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {perfumes
              .filter(p => p.id !== perfume.id)
              .sort(() => 0.5 - Math.random())
              .slice(0, 3)
              .map(p => (
                <div key={p.id} className="text-center group">
                  <Link href={`/perfumes/${p.id}`}>
                    <div className="relative aspect-[4/5] overflow-hidden bg-muted mb-4 rounded-xl">
                      <Image 
                        src={p.imageUrl} 
                        alt={p.name} 
                        fill 
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform" 
                      />
                    </div>
                    <h3 className="font-headline text-xl mb-1">{p.name}</h3>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">{p.noteFamilies.join(", ")}</p>
                  </Link>
                </div>
              ))}
          </div>
        </section>
      </main>
    </div>
  );
}
