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
      } else {
        localStorage.setItem("maroma_user_profile", JSON.stringify(profile));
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

  // Helper functions for dynamic slider colors
  const getFreshnessColor = (val: number) => `hsl(${140 - val * 0.2}, ${40 + val * 0.4}%, ${20 + val * 0.4}%)`;
  const getWarmthColor = (val: number) => `hsl(${35 - val * 0.1}, ${80 + val * 0.2}%, ${55 - val * 0.05}%)`;
  const getSweetnessColor = (val: number) => `hsl(${340 + val * 0.1}, ${30 + val * 0.5}%, ${70 - val * 0.1}%)`;
  const getEarthinessColor = (val: number) => `hsl(25, ${val * 0.4}%, ${75 - val * 0.4}%)`;

  return (
    <div className="min-h-screen bg-transparent">
      <Header />
      <main className="container mx-auto px-4 pt-48 pb-32 max-w-5xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-headline mb-4">Maroma Intuition</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto italic">
            Find your perfect fragrance by feeling. Let your intuition guide you to adjust the sliders below and we will recommend the perfect scent based on your feelings.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <Card className="rounded-none border-primary/20 shadow-none bg-white/60 backdrop-blur-sm p-8">
            <CardHeader className="px-0 pt-0 mb-8">
              <CardTitle className="font-headline text-3xl">Intuition Sliders</CardTitle>
              <CardDescription className="uppercase tracking-widest text-[10px] font-bold">Adjust the levels below to create your perfect scent profile.</CardDescription>
            </CardHeader>
            <CardContent className="px-0 space-y-14">
              {/* FRESHNESS */}
              <div className="space-y-5">
                <div className="flex justify-between items-center text-sm uppercase tracking-widest font-bold">
                  <span>Freshness</span>
                  <span className="text-primary font-spartan text-lg">{profile.freshness}%</span>
                </div>
                <Slider 
                  value={[profile.freshness]} 
                  onValueChange={(val) => handleSliderChange("freshness", val)} 
                  max={100} step={1} 
                  rangeStyle={{ backgroundColor: getFreshnessColor(profile.freshness) }}
                  thumbStyle={{ backgroundColor: getFreshnessColor(profile.freshness) }}
                />
                <div className="flex justify-between text-[10px] text-muted-foreground uppercase tracking-widest font-bold italic">
                  <span>Deep / Dark</span>
                  <span>Light / Crisp</span>
                </div>
              </div>

              {/* WARMTH */}
              <div className="space-y-5">
                <div className="flex justify-between items-center text-sm uppercase tracking-widest font-bold">
                  <span>Warmth</span>
                  <span className="text-primary font-spartan text-lg">{profile.warmth}%</span>
                </div>
                <Slider 
                  value={[profile.warmth]} 
                  onValueChange={(val) => handleSliderChange("warmth", val)} 
                  max={100} step={1} 
                  rangeStyle={{ backgroundColor: getWarmthColor(profile.warmth) }}
                  thumbStyle={{ backgroundColor: getWarmthColor(profile.warmth) }}
                />
                <div className="flex justify-between text-[10px] text-muted-foreground uppercase tracking-widest font-bold italic">
                  <span>Cool / Breezy</span>
                  <span>Amber / Solar</span>
                </div>
              </div>

              {/* SWEETNESS */}
              <div className="space-y-5">
                <div className="flex justify-between items-center text-sm uppercase tracking-widest font-bold">
                  <span>Sweetness</span>
                  <span className="text-primary font-spartan text-lg">{profile.sweetness}%</span>
                </div>
                <Slider 
                  value={[profile.sweetness]} 
                  onValueChange={(val) => handleSliderChange("sweetness", val)} 
                  max={100} step={1} 
                  rangeStyle={{ backgroundColor: getSweetnessColor(profile.sweetness) }}
                  thumbStyle={{ backgroundColor: getSweetnessColor(profile.sweetness) }}
                />
                <div className="flex justify-between text-[10px] text-muted-foreground uppercase tracking-widest font-bold italic">
                  <span>Dry / Sharp</span>
                  <span>Honeyed / Gourmand</span>
                </div>
              </div>

              {/* EARTHINESS */}
              <div className="space-y-5">
                <div className="flex justify-between items-center text-sm uppercase tracking-widest font-bold">
                  <span>Earthiness</span>
                  <span className="text-primary font-spartan text-lg">{profile.earthiness}%</span>
                </div>
                <Slider 
                  value={[profile.earthiness]} 
                  onValueChange={(val) => handleSliderChange("earthiness", val)} 
                  max={100} step={1} 
                  rangeStyle={{ backgroundColor: getEarthinessColor(profile.earthiness) }}
                  thumbStyle={{ backgroundColor: getEarthinessColor(profile.earthiness) }}
                />
                <div className="flex justify-between text-[10px] text-muted-foreground uppercase tracking-widest font-bold italic">
                  <span>Airy / Synthetic</span>
                  <span>Rooted / Forest-like</span>
                </div>
              </div>

              <Button 
                onClick={handleGenerate} 
                disabled={isGenerating || isUserLoading}
                className="w-full h-16 bg-primary hover:bg-primary/90 text-white rounded-none uppercase tracking-[0.3em] text-xs font-bold shadow-xl transition-all active:scale-95"
              >
                {isGenerating ? <Loader2 className="w-5 h-5 mr-3 animate-spin" /> : <Sparkles className="w-5 h-5 mr-3" />}
                {isGenerating ? "Synthesizing DNA..." : "Generate Scent Summary"}
              </Button>
            </CardContent>
          </Card>

          <div className="lg:sticky lg:top-32 space-y-8">
            {result ? (
              <div className="animate-in fade-in slide-in-from-right-8 duration-1000">
                <div className="relative p-12 bg-white shadow-2xl border border-primary/10 overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-16 translate-x-16"></div>
                  <div className="absolute bottom-0 left-0 w-40 h-40 bg-secondary/5 rounded-full translate-y-20 -translate-x-20"></div>
                  
                  <h3 className="font-headline text-3xl mb-8 relative">Your Fragrance DNA</h3>
                  <p className="text-2xl font-headline italic leading-relaxed text-muted-foreground mb-12 relative">
                    "{result.summary}"
                  </p>
                  
                  <Link href="/recommendations">
                    <Button size="lg" className="w-full bg-secondary hover:bg-secondary/90 text-white rounded-none h-16 uppercase tracking-[0.2em] text-xs font-bold">
                      View Personalized Recommendations
                      <Send className="w-4 h-4 ml-3" />
                    </Button>
                  </Link>
                </div>
                <p className="mt-8 text-center text-[10px] uppercase tracking-widest text-muted-foreground font-bold italic">
                  Your profile is securely saved in the Maroma Cloud.
                </p>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-primary/20 bg-primary/5 min-h-[500px]">
                <Sparkles className="w-16 h-16 text-primary/30 mb-8 animate-pulse" />
                <h3 className="font-headline text-3xl mb-4 text-primary/60">Discovery Pending</h3>
                <p className="text-muted-foreground italic text-lg">
                  Adjust the intuition sliders and click generate to reveal your personalized olfactory identity.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
