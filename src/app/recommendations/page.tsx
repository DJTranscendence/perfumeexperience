"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { perfumes } from "@/data/perfumes";
import { 
  generatePerfumeRecommendations, 
  type GeneratePerfumeRecommendationsOutput 
} from "@/ai/flows/generate-perfume-recommendations";
import { Loader2, Sparkles, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useUser, useFirestore } from "@/firebase";
import { doc, getDoc } from "firebase/firestore";

export default function Recommendations() {
  const { user, isUserLoading: isAuthLoading } = useUser();
  const db = useFirestore();

  const [recommendations, setRecommendations] = useState<GeneratePerfumeRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function getRecs() {
      // Prioritize Firestore, fallback to LocalStorage
      let profileData = null;

      if (user && db) {
        const docRef = doc(db, "users", user.uid, "userProfile");
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          profileData = {
            warmth: data.warmthPreference,
            freshness: data.freshnessPreference,
            sweetness: data.sweetnessPreference,
            earthiness: data.earthinessPreference,
          };
        }
      }

      if (!profileData) {
        const storedProfile = localStorage.getItem("maroma_user_profile");
        if (storedProfile) {
          profileData = JSON.parse(storedProfile);
        }
      }

      if (!profileData) {
        setIsLoading(false);
        if (!isAuthLoading) {
          setError("No profile found. Please build your Maroma YOU profile first.");
        }
        return;
      }

      try {
        const results = await generatePerfumeRecommendations({
          userProfile: profileData,
          perfumeCatalog: perfumes,
        });
        setRecommendations(results);
      } catch (err) {
        console.error(err);
        setError("A sensory error occurred. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    }

    if (!isAuthLoading) {
      getRecs();
    }
  }, [user, db, isAuthLoading]);

  if (isLoading || isAuthLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-32 flex flex-col items-center justify-center">
          <Loader2 className="w-12 h-12 text-primary animate-spin mb-8" />
          <h1 className="text-3xl font-headline italic">Consulting the Master Perfumer...</h1>
          <p className="text-muted-foreground mt-4">We are analyzing your DNA against our finest essences.</p>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-32 text-center">
          <h1 className="text-3xl font-headline mb-6">{error}</h1>
          <Link href="/profile">
            <Button className="bg-primary hover:bg-primary/90 text-white rounded-none uppercase tracking-widest text-xs px-10">
              Build Profile
            </Button>
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-20">
          <span className="text-sm uppercase tracking-[0.3em] text-secondary mb-2 block">Curated Selection</span>
          <h1 className="text-5xl md:text-6xl font-headline mb-6">Your Perfect Matches</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto italic">
            Based on your Maroma YOU profile, we've selected these fragrances 
            that resonate with your individual spirit.
          </p>
        </div>

        <div className="space-y-32">
          {recommendations?.recommendations.map((rec, index) => {
            const perfume = perfumes.find(p => p.id === rec.perfumeId);
            if (!perfume) return null;

            return (
              <div 
                key={rec.perfumeId} 
                className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-16 items-center animate-in fade-in slide-in-from-bottom-12 duration-1000`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="w-full lg:w-1/2 relative group">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image 
                      src={perfume.imageUrl} 
                      alt={perfume.name} 
                      fill 
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-1000 group-hover:scale-105" 
                    />
                  </div>
                  <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-primary/10 border border-primary/20 -z-10"></div>
                </div>

                <div className="w-full lg:w-1/2 flex flex-col justify-center">
                  <div className="mb-8">
                    <div className="flex gap-2 mb-4">
                      {perfume.noteFamilies.map(f => (
                        <span key={f} className="text-[10px] uppercase tracking-widest font-bold text-secondary">{f}</span>
                      ))}
                    </div>
                    <h2 className="text-4xl font-headline mb-4">{perfume.name}</h2>
                    <p className="text-xl font-headline italic text-primary">{perfume.price}</p>
                  </div>

                  <div className="bg-white/50 backdrop-blur-sm border border-primary/10 p-8 mb-8 relative">
                    <Sparkles className="absolute top-4 right-4 w-5 h-5 text-primary opacity-30" />
                    <h4 className="text-xs uppercase tracking-widest font-bold mb-4 text-primary">Why it matches you:</h4>
                    <p className="text-lg font-headline italic leading-relaxed text-muted-foreground">
                      "{rec.explanation}"
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <Link href={`/perfumes/${perfume.id}`} className="flex-1">
                      <Button variant="outline" className="w-full h-14 rounded-none border-primary text-primary hover:bg-primary hover:text-white uppercase tracking-widest text-xs">
                        View Details
                      </Button>
                    </Link>
                    <Button className="h-14 bg-secondary hover:bg-secondary/90 text-white rounded-none uppercase tracking-widest text-xs px-8">
                      <ShoppingBag className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-32 pt-24 border-t text-center">
          <h3 className="text-3xl font-headline mb-8">Not quite right?</h3>
          <Link href="/profile">
            <Button variant="outline" className="rounded-none px-12 uppercase tracking-widest text-xs h-14">
              Refine Your Profile
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
