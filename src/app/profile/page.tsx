
"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Sparkles, ShoppingBag, ChevronDown, ChevronUp } from "lucide-react";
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

      // Generate summary and recommendations in parallel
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
        description: "Your personalized summary and recommendations are ready.",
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
        <div className="text-center mb-24 animate-in fade-in slide-in-from-top-8 duration-1000">
          <h1 className="text-6xl md:text-8xl font-headline mb-6 text-secondary">Maroma Intuition</h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto italic leading-relaxed text-center">
            Find your fragrance by feeling. Let your intuition <br /> guide you to discover the perfect scent for you.
          </p>
        </div>

        <div className="space-y-24">
          <Card className="rounded-none border-primary/10 shadow-none bg-white/60 backdrop-blur-2xl p-8 md:p-24 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <CardHeader className="px-0 pt-0 mb-16 text-center">
              <CardTitle className="font-headline text-5xl md:text-6xl mb-4 text-center">Intuition Sliders</CardTitle>
              <CardDescription className="uppercase tracking-[0.4em] text-xs font-bold text-primary text-center">
                Adjust the levels below to create <br /> your perfect scent profile.
              </CardDescription>
            </CardHeader>
            <CardContent className="px-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-32 gap-y-20">
                <div className="space-y-8">
                  <div className="flex justify-between items-center text-sm uppercase tracking-[0.3em] font-bold">
                    <span>Freshness</span>
                    <span className="text-primary font-spartan text-3xl">{profile.freshness}%</span>
                  </div>
                  <Slider 
                    value={[profile.freshness]} 
                    onValueChange={(val) => handleSliderChange("freshness", val)} 
                    max={100} step={1} 
                    rangeStyle={{ backgroundColor: getFreshnessColor(profile.freshness) }}
                    thumbStyle={{ backgroundColor: getFreshnessColor(profile.freshness) }}
                  />
                  <div className="flex justify-between text-[11px] text-muted-foreground uppercase tracking-[0.4em] font-bold italic">
                    <span>Deep / Dark</span>
                    <span>Light / Crisp</span>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="flex justify-between items-center text-sm uppercase tracking-[0.3em] font-bold">
                    <span>Warmth</span>
                    <span className="text-primary font-spartan text-3xl">{profile.warmth}%</span>
                  </div>
                  <Slider 
                    value={[profile.warmth]} 
                    onValueChange={(val) => handleSliderChange("warmth", val)} 
                    max={100} step={1} 
                    rangeStyle={{ backgroundColor: getWarmthColor(profile.warmth) }}
                    thumbStyle={{ backgroundColor: getWarmthColor(profile.warmth) }}
                  />
                  <div className="flex justify-between text-[11px] text-muted-foreground uppercase tracking-[0.4em] font-bold italic">
                    <span>Cool / Breezy</span>
                    <span>Amber / Solar</span>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="flex justify-between items-center text-sm uppercase tracking-[0.3em] font-bold">
                    <span>Sweetness</span>
                    <span className="text-primary font-spartan text-3xl">{profile.sweetness}%</span>
                  </div>
                  <Slider 
                    value={[profile.sweetness]} 
                    onValueChange={(val) => handleSliderChange("sweetness", val)} 
                    max={100} step={1} 
                    rangeStyle={{ backgroundColor: getSweetnessColor(profile.sweetness) }}
                    thumbStyle={{ backgroundColor: getSweetnessColor(profile.sweetness) }}
                  />
                  <div className="flex justify-between text-[11px] text-muted-foreground uppercase tracking-[0.4em] font-bold italic">
                    <span>Dry / Sharp</span>
                    <span>Honeyed / Gourmand</span>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="flex justify-between items-center text-sm uppercase tracking-[0.3em] font-bold">
                    <span>Earthiness</span>
                    <span className="text-primary font-spartan text-3xl">{profile.earthiness}%</span>
                  </div>
                  <Slider 
                    value={[profile.earthiness]} 
                    onValueChange={(val) => handleSliderChange("earthiness", val)} 
                    max={100} step={1} 
                    rangeStyle={{ backgroundColor: getEarthinessColor(profile.earthiness) }}
                    thumbStyle={{ backgroundColor: getEarthinessColor(profile.earthiness) }}
                  />
                  <div className="flex justify-between text-[11px] text-muted-foreground uppercase tracking-[0.4em] font-bold italic">
                    <span>Airy / Synthetic</span>
                    <span>Rooted / Forest-like</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-center mt-24">
                <Button 
                  onClick={handleGenerate} 
                  disabled={isGenerating || isUserLoading}
                  className="w-full h-24 bg-primary hover:bg-primary/90 text-white rounded-none uppercase tracking-[0.5em] text-sm font-bold shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-6"
                >
                  {isGenerating ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6" />}
                  {isGenerating ? "CREATING YOUR SCENT PROFILE" : "CREATE YOUR SCENT PROFILE"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {result && (
            <div className="space-y-16 animate-in fade-in slide-in-from-bottom-12 duration-1000">
              {/* DNA SUMMARY SECTION - RE-DESIGNED TO BE COMPACT */}
              <div className="relative p-8 md:p-12 bg-white/90 backdrop-blur-xl shadow-2xl border border-primary/10 overflow-hidden flex flex-col justify-center text-center max-w-4xl mx-auto rounded-[2rem]">
                <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full -translate-y-24 translate-x-24"></div>
                
                <h3 className="font-headline text-2xl mb-6 relative text-secondary">Your Fragrance DNA</h3>
                <p className={cn(
                  "text-lg md:text-xl font-headline italic leading-relaxed text-muted-foreground relative max-w-3xl mx-auto mb-4 transition-all duration-500",
                  !showFullSummary && "line-clamp-3"
                )}>
                  "{result.summary}"
                </p>
                
                <button 
                  onClick={() => setShowFullSummary(!showFullSummary)}
                  className="relative self-center text-[10px] uppercase tracking-[0.3em] font-bold text-primary hover:text-secondary transition-colors mb-8 flex items-center gap-2"
                >
                  {showFullSummary ? (
                    <>Show less <ChevronUp className="w-3 h-3" /></>
                  ) : (
                    <>Click here to read more <ChevronDown className="w-3 h-3" /></>
                  )}
                </button>

                <div className="relative bg-primary/5 border border-primary/20 p-6 rounded-2xl flex flex-col items-center gap-2">
                  <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-secondary">Special Boutique Offer</span>
                  <p className="text-sm font-headline italic text-primary">
                    Receive a complimentary discovery kit with your first DNA-matched Roll On.
                  </p>
                  <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-muted-foreground mt-1">Code: INTUITION-KIT</span>
                </div>
              </div>

              {recommendations && (
                <div className="space-y-24">
                  <div className="text-center">
                    <span className="text-sm uppercase tracking-[0.3em] text-primary font-bold mb-4 block">Personalized Curation</span>
                    <h2 className="text-5xl md:text-7xl font-headline text-secondary text-center">Your Perfect Matches</h2>
                  </div>
                  
                  <div className="space-y-32">
                    {recommendations.recommendations.map((rec, index) => {
                      const perfume = catalog?.find(p => p.id === rec.perfumeId);
                      if (!perfume) return null;

                      return (
                        <div 
                          key={rec.perfumeId} 
                          className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-16 items-center`}
                        >
                          <div className="w-full lg:w-1/2 relative group">
                            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-xl border border-primary/5">
                              <Image 
                                src={perfume.mainImageUrl || perfume.imageUrl} 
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
                                {(perfume.noteFamilies || []).map((f: string) => (
                                  <span key={f} className="text-[10px] uppercase tracking-widest font-bold text-secondary">{f}</span>
                                ))}
                              </div>
                              <h2 className="text-4xl font-headline mb-4">{perfume.name}</h2>
                              <p className="text-xl font-headline italic text-primary">{perfume.price || "₹450.00"}</p>
                            </div>

                            <div className="bg-white/50 backdrop-blur-sm border border-primary/10 p-8 mb-8 relative">
                              <Sparkles className="absolute top-4 right-4 w-5 h-5 text-primary opacity-30" />
                              <h4 className="text-xs uppercase tracking-widest font-bold mb-4 text-primary">Olfactory Resonance:</h4>
                              <p className="text-lg font-headline italic leading-relaxed text-muted-foreground">
                                "{rec.explanation}"
                              </p>
                            </div>

                            <div className="flex gap-4">
                              <Link href={`/perfumes/${perfume.id}`} className="flex-1">
                                <Button variant="outline" className="w-full h-14 rounded-none border-primary text-primary hover:bg-primary hover:text-white uppercase tracking-widest text-xs font-bold">
                                  View Scent Details
                                </Button>
                              </Link>
                              <Link href={perfume.maromaUrl} target="_blank">
                                <Button className="h-14 bg-secondary hover:bg-secondary/90 text-white rounded-none uppercase tracking-widest text-xs px-8 font-bold">
                                  <ShoppingBag className="w-4 h-4 mr-2" />
                                  Experience Now
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
              
              <p className="text-center text-[11px] uppercase tracking-[0.4em] text-muted-foreground font-bold italic pb-12 text-center">
                Your profile is securely saved in the Maroma Cloud.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
