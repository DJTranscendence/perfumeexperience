"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Sparkles, Send } from "lucide-react";
import { generateScentProfileSummary, type MaromaYouProfileInput, type ScentProfileSummaryOutput } from "@/ai/flows/generate-scent-profile-summary";
import Link from "next/link";
import { useUser, useFirestore, useAuth } from "@/firebase";
import { doc, getDoc, serverTimestamp } from "firebase/firestore";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { initiateAnonymousSignIn } from "@/firebase/non-blocking-login";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";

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
    setIsGenerating(true);
    try {
      if (!user) {
        initiateAnonymousSignIn(auth);
      }

      const summary = await generateScentProfileSummary(profile);
      setResult(summary);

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
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        }, { merge: true });
      }
      
      toast({
        title: "DNA Synced",
        description: "Your olfactory preferences have been saved to your profile.",
      });

    } catch (error) {
      console.error("Failed to generate profile summary", error);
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
      <main className="container mx-auto px-4 pt-48 pb-32 max-w-[1600px]">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-headline mb-4">Maroma Intuition</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto italic">
            Find your perfect fragrance by feeling. Let your intuition guide you to adjust the sliders below and we will recommend the perfect scent based on your sensory DNA.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <Card className="rounded-none border-primary/20 shadow-none bg-white/60 backdrop-blur-sm p-12">
            <CardHeader className="px-0 pt-0 mb-12">
              <CardTitle className="font-headline text-4xl">Intuition Sliders</CardTitle>
              <CardDescription className="uppercase tracking-widest text-xs font-bold text-primary/60">Adjust the levels below to create your perfect scent profile.</CardDescription>
            </CardHeader>
            <CardContent className="px-0 space-y-20">
              <div className="space-y-6">
                <div className="flex justify-between items-center text-sm uppercase tracking-widest font-bold">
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
                <div className="flex justify-between text-[11px] text-muted-foreground uppercase tracking-widest font-bold italic">
                  <span>Deep / Dark</span>
                  <span>Light / Crisp</span>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center text-sm uppercase tracking-widest font-bold">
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
                <div className="flex justify-between text-[11px] text-muted-foreground uppercase tracking-widest font-bold italic">
                  <span>Cool / Breezy</span>
                  <span>Amber / Solar</span>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center text-sm uppercase tracking-widest font-bold">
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
                <div className="flex justify-between text-[11px] text-muted-foreground uppercase tracking-widest font-bold italic">
                  <span>Dry / Sharp</span>
                  <span>Honeyed / Gourmand</span>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center text-sm uppercase tracking-widest font-bold">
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
                <div className="flex justify-between text-[11px] text-muted-foreground uppercase tracking-widest font-bold italic">
                  <span>Airy / Synthetic</span>
                  <span>Rooted / Forest-like</span>
                </div>
              </div>

              <Button 
                onClick={handleGenerate} 
                disabled={isGenerating || isUserLoading}
                className="w-full h-20 bg-primary hover:bg-primary/90 text-white rounded-none uppercase tracking-[0.4em] text-sm font-bold shadow-2xl transition-all active:scale-95 mt-12"
              >
                {isGenerating ? <Loader2 className="w-6 h-6 mr-4 animate-spin" /> : <Sparkles className="w-6 h-6 mr-4" />}
                {isGenerating ? "Synthesizing DNA..." : "Generate Scent Summary"}
              </Button>
            </CardContent>
          </Card>

          <div className="lg:sticky lg:top-48 h-full min-h-[600px]">
            {result ? (
              <div className="animate-in fade-in slide-in-from-right-12 duration-1000 h-full">
                <div className="relative p-16 bg-white shadow-2xl border border-primary/10 overflow-hidden h-full flex flex-col justify-center min-h-[600px]">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-32 translate-x-32"></div>
                  <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/5 rounded-full translate-y-40 -translate-x-40"></div>
                  
                  <h3 className="font-headline text-4xl mb-12 relative">Your Fragrance DNA</h3>
                  <p className="text-3xl font-headline italic leading-relaxed text-muted-foreground mb-16 relative">
                    "{result.summary}"
                  </p>
                  
                  <Link href="/recommendations" className="relative">
                    <Button size="lg" className="w-full bg-secondary hover:bg-secondary/90 text-white rounded-none h-20 uppercase tracking-[0.3em] text-xs font-bold shadow-xl">
                      View Personalized Recommendations
                      <Send className="w-5 h-5 ml-4" />
                    </Button>
                  </Link>
                </div>
                <p className="mt-8 text-center text-[10px] uppercase tracking-widest text-muted-foreground font-bold italic">
                  Your profile is securely saved in the Maroma Cloud.
                </p>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-16 text-center relative overflow-hidden min-h-[600px] border border-primary/10 bg-secondary">
                <div className="absolute inset-0 opacity-40">
                  <Image 
                    src="https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Background%201.png?alt=media&token=1ba6123b-7162-416a-a8ce-8ef751762dc4"
                    alt="Discovery Background"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
                
                <div className="relative z-10 space-y-12 animate-in fade-in zoom-in-95 duration-1000">
                  <div className="flex justify-center">
                    <div className="relative">
                      <Sparkles className="w-24 h-24 text-primary animate-pulse" />
                      <div className="absolute inset-0 blur-3xl bg-primary/40 rounded-full -z-10"></div>
                    </div>
                  </div>
                  
                  <div className="space-y-8">
                    <h3 className="font-headline text-6xl text-primary drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">Discovery Pending</h3>
                    <p className="text-white/90 italic text-2xl max-w-md mx-auto leading-relaxed font-headline">
                      Adjust the intuition sliders and click generate to reveal your personalized olfactory identity.
                    </p>
                  </div>
                </div>

                <div className="absolute inset-8 border border-primary/20 pointer-events-none"></div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
