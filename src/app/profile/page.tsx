"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Sparkles, ChevronDown, ChevronUp } from "lucide-react";
import { generateScentProfileSummary, type MaromaYouProfileInput, type ScentProfileSummaryOutput } from "@/ai/flows/generate-scent-profile-summary";
import { generatePerfumeRecommendations, type GeneratePerfumeRecommendationsOutput } from "@/ai/flows/generate-perfume-recommendations";
import Link from "next/link";
import Image from "next/image";
import { useUser, useFirestore, useAuth, useCollection, useMemoFirebase } from "@/firebase";
import { doc, getDoc, serverTimestamp, collection } from "firebase/firestore";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { initiateAnonymousSignIn } from "@/firebase/non-blocking-login";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function ProfileBuilder() {
  const { user, isUserLoading } = useUser();
  const db = useFirestore();
  const auth = useAuth();
  const { toast } = useToast();

  const [profile, setProfile] = useState<MaromaYouProfileInput>({
    warmth: 50,
    freshness: 50,
    sweetness: 50,
    earthiness: 50,
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<ScentProfileSummaryOutput | null>(null);
  const [recommendations, setRecommendations] = useState<GeneratePerfumeRecommendationsOutput | null>(null);
  const [showFullSummary, setShowFullSummary] = useState(false);

  const perfumesQuery = useMemoFirebase(() => collection(db, 'perfumes'), [db]);
  const { data: catalog } = useCollection(perfumesQuery);

  // Auto-scroll to sliders on load
  useEffect(() => {
    const timer = setTimeout(() => {
      window.scrollTo({
        top: 320,
        behavior: 'smooth'
      });
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (user && db) {
      const docRef = doc(db, "users", user.uid);
      getDoc(docRef).then((docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          setProfile({
            warmth: data.warmthPreference || 50,
            freshness: data.freshnessPreference || 50,
            sweetness: data.sweetnessPreference || 50,
            earthiness: data.earthinessPreference || 50,
          });
        }
      });
    }
  }, [user, db]);

  const handleSliderChange = (key: keyof MaromaYouProfileInput, value: number[]) => {
    setProfile(prev => ({ ...prev, [key]: value[0] }));
  };

  const handleGenerate = async () => {
    if (!catalog || catalog.length === 0) {
      toast({
        title: "Preparing Lab",
        description: "The essence catalog is still loading. Please wait a moment.",
      });
      return;
    }

    setIsGenerating(true);
    try {
      if (!user) {
        initiateAnonymousSignIn(auth);
      }

      const [summary, recs] = await Promise.all([
        generateScentProfileSummary(profile),
        generatePerfumeRecommendations({
          userProfile: profile,
          perfumeCatalog: catalog.map(p => ({
            id: p.id,
            name: p.name,
            description: p.description,
            noteFamilies: p.noteFamilies || [],
            warmth: p.warmth || 50,
            freshness: p.freshness || 50,
            sweetness: p.sweetness || 50,
            earthiness: p.earthiness || 50,
          })),
        })
      ]);

      setResult(summary);
      setRecommendations(recs);

      if (user && db) {
        const userProfileRef = doc(db, "users", user.uid);
        setDocumentNonBlocking(userProfileRef, {
          id: user.uid,
          email: user.email || "anonymous",
          firstName: "Maroma",
          lastName: "User",
          warmthPreference: profile.warmth,
          freshnessPreference: profile.freshness,
          sweetnessPreference: profile.sweetness,
          earthinessPreference: profile.earthiness,
          updatedAt: serverTimestamp(),
        }, { merge: true });
      }
      
      toast({
        title: "Analysis Complete",
        description: "Your personalized profile and recommendations are ready.",
      });

    } catch (error) {
      console.error("Failed to generate profile results", error);
      toast({
        variant: "destructive",
        title: "Connection Error",
        description: "We couldn't reach the sensory lab. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const getFreshnessColor = (val: number) => `hsl(${140 - val * 0.2}, ${40 + val * 0.4}%, ${20 + val * 0.4}%)`;
  const getWarmthColor = (val: number) => `hsl(${35 - val * 0.1}, ${80 + val * 0.2}%, ${55 - val * 0.05}%)`;
  const getSweetnessColor = (val: number) => `hsl(${340 + val * 0.1}, ${30 + val * 0.5}%, ${70 - val * 0.1}%)`;
  const getEarthinessColor = (val: number) => `hsl(25, ${val * 0.4}%, ${75 - val * 0.4}%)`;

  return (
    <div className="min-h-screen bg-transparent">
      <Header />
      <main className="container mx-auto px-4 pt-48 pb-32 w-full max-w-[1600px]">
        <div className="text-center mb-12 animate-in fade-in slide-in-from-top-8 duration-1000">
          <h1 className="text-6xl md:text-8xl font-headline mb-6 text-secondary">Maroma Intuition</h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto italic leading-relaxed text-center">
            Find your fragrance by feeling. Let your intuition <br /> guide you to discover the perfect scent for you.
          </p>
        </div>

        <div className="space-y-8">
          <Card id="sliders-card" className="rounded-[2rem] border-primary/10 shadow-none bg-white/60 backdrop-blur-2xl p-6 md:p-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <CardHeader className="px-0 pt-0 mb-8 text-center">
              <CardTitle className="font-headline text-4xl md:text-5xl mb-4 text-center">Intuition Sliders</CardTitle>
              <CardDescription className="uppercase tracking-[0.4em] text-xs font-bold text-primary text-center">
                Adjust the levels below to create <br /> your perfect scent profile.
              </CardDescription>
            </CardHeader>
            <CardContent className="px-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-32 gap-y-12">
                <div className="space-y-6">
                  <div className="flex justify-between items-center text-sm uppercase tracking-[0.3em] font-bold">
                    <span>Freshness</span>
                    <span className="text-primary font-spartan text-2xl">{profile.freshness}%</span>
                  </div>
                  <Slider 
                    value={[profile.freshness]} 
                    onValueChange={(val) => handleSliderChange("freshness", val)} 
                    max={100} step={1} 
                    rangeStyle={{ backgroundColor: getFreshnessColor(profile.freshness) }}
                    thumbStyle={{ backgroundColor: getFreshnessColor(profile.freshness) }}
                  />
                </div>

                <div className="space-y-6">
                  <div className="flex justify-between items-center text-sm uppercase tracking-[0.3em] font-bold">
                    <span>Warmth</span>
                    <span className="text-primary font-spartan text-2xl">{profile.warmth}%</span>
                  </div>
                  <Slider 
                    value={[profile.warmth]} 
                    onValueChange={(val) => handleSliderChange("warmth", val)} 
                    max={100} step={1} 
                    rangeStyle={{ backgroundColor: getWarmthColor(profile.warmth) }}
                    thumbStyle={{ backgroundColor: getWarmthColor(profile.warmth) }}
                  />
                </div>

                <div className="space-y-6">
                  <div className="flex justify-between items-center text-sm uppercase tracking-[0.3em] font-bold">
                    <span>Sweetness</span>
                    <span className="text-primary font-spartan text-2xl">{profile.sweetness}%</span>
                  </div>
                  <Slider 
                    value={[profile.sweetness]} 
                    onValueChange={(val) => handleSliderChange("sweetness", val)} 
                    max={100} step={1} 
                    rangeStyle={{ backgroundColor: getSweetnessColor(profile.sweetness) }}
                    thumbStyle={{ backgroundColor: getSweetnessColor(profile.sweetness) }}
                  />
                </div>

                <div className="space-y-6">
                  <div className="flex justify-between items-center text-sm uppercase tracking-[0.3em] font-bold">
                    <span>Earthiness</span>
                    <span className="text-primary font-spartan text-2xl">{profile.earthiness}%</span>
                  </div>
                  <Slider 
                    value={[profile.earthiness]} 
                    onValueChange={(val) => handleSliderChange("earthiness", val)} 
                    max={100} step={1} 
                    rangeStyle={{ backgroundColor: getEarthinessColor(profile.earthiness) }}
                    thumbStyle={{ backgroundColor: getEarthinessColor(profile.earthiness) }}
                  />
                </div>
              </div>

              <div className="flex justify-center mt-12">
                <Button 
                  onClick={handleGenerate} 
                  disabled={isGenerating || isUserLoading}
                  className="w-full h-20 bg-primary hover:bg-primary/90 text-white rounded-xl uppercase tracking-[0.5em] text-sm font-bold shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-6"
                >
                  {isGenerating ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6" />}
                  {isGenerating ? "CREATING YOUR SCENT PROFILE" : "CREATE YOUR SCENT PROFILE"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {result && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <div className="relative p-6 md:p-8 bg-white/90 backdrop-blur-xl shadow-2xl border border-primary/10 overflow-hidden flex flex-col justify-center text-center max-w-3xl mx-auto rounded-[2rem]">
                <h3 className="font-headline text-xl mb-4 text-secondary">Your Fragrance Profile</h3>
                <p className={cn(
                  "text-[15px] md:text-lg font-headline italic leading-relaxed text-muted-foreground relative max-w-2xl mx-auto mb-4 transition-all duration-500",
                  !showFullSummary && "line-clamp-2"
                )}>
                  "{result.summary}"
                </p>
                
                <button 
                  onClick={() => setShowFullSummary(!showFullSummary)}
                  className="relative self-center text-[10px] uppercase tracking-[0.3em] font-bold text-primary hover:text-secondary transition-colors mb-6 flex items-center gap-2"
                >
                  {showFullSummary ? (
                    <>Show less <ChevronUp className="w-3 h-3" /></>
                  ) : (
                    <>Click here to read your Fragrance Profile <ChevronDown className="w-3 h-3" /></>
                  )}
                </button>

                <div className="relative bg-primary/5 border border-primary/10 p-4 rounded-xl flex flex-col items-center gap-1">
                  <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-secondary">Special Boutique Offer</span>
                  <p className="text-xs font-headline italic text-primary">
                    Receive a complimentary discovery kit with your first Profile-matched Roll On.
                  </p>
                  <span className="text-[8px] uppercase tracking-[0.2em] font-bold text-muted-foreground mt-1">Code: INTUITION-KIT</span>
                </div>
              </div>

              {recommendations && (
                <div className="space-y-12">
                  <div className="text-center">
                    <h2 className="text-4xl md:text-6xl font-headline text-secondary text-center">Your Perfect Matches</h2>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {recommendations.recommendations.map((rec) => {
                      const perfume = catalog?.find(p => p.id === rec.perfumeId);
                      if (!perfume) return null;

                      return (
                        <Card 
                          key={rec.perfumeId} 
                          className="group relative flex flex-col bg-white/95 backdrop-blur-xl border border-primary/10 rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:shadow-2xl hover:border-primary/20 p-6 shadow-xl"
                        >
                          <div className="relative w-full aspect-[4/5] mb-6 group-hover:scale-[1.02] transition-transform duration-700">
                            <Image 
                              src={perfume.mainImageUrl || perfume.imageUrl} 
                              alt={perfume.name} 
                              fill 
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              className="object-contain drop-shadow-2xl" 
                            />
                          </div>

                          <div className="flex flex-col flex-1 text-center">
                            <h3 className="text-2xl font-headline text-secondary mb-1 lowercase tracking-tight">
                              {perfume.name}
                            </h3>
                            
                            <p className="text-lg font-headline italic text-primary mb-4">
                              {perfume.price || "₹450.00"}
                            </p>

                            <div className="relative mb-6 px-2">
                              <p className="text-sm font-headline italic leading-relaxed text-muted-foreground line-clamp-3">
                                "{rec.explanation}"
                              </p>
                            </div>

                            <div className="mt-auto pt-4 flex flex-col gap-3">
                              <Link href={perfume.maromaUrl} target="_blank">
                                <Button className="w-full h-12 bg-secondary hover:bg-primary text-white rounded-full uppercase tracking-[0.4em] text-[9px] font-bold shadow-lg transition-all active:scale-95">
                                  Buy Now
                                </Button>
                              </Link>
                              <Link href={`/perfumes/${perfume.id}`}>
                                <button className="text-[8px] uppercase tracking-[0.3em] font-bold text-muted-foreground hover:text-primary transition-colors">
                                  View Scent Architecture
                                </button>
                              </Link>
                            </div>
                          </div>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
