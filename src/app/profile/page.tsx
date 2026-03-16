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
        <div className="text-center mb-24 animate-in fade-in slide-in-from-top-8 duration-1000">
          <h1 className="text-6xl md:text-8xl font-headline mb-6 text-secondary">Maroma Intuition</h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto italic leading-relaxed">
            "Find your perfect fragrance by feeling. Let your intuition guide you to reveal your unique sensory DNA."
          </p>
        </div>

        <div className="space-y-24">
          {/* FULL WIDTH SLIDERS SECTION */}
          <Card className="rounded-none border-primary/10 shadow-none bg-white/60 backdrop-blur-2xl p-8 md:p-24 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <CardHeader className="px-0 pt-0 mb-16">
              <CardTitle className="font-headline text-5xl md:text-6xl mb-4">Intuition Sliders</CardTitle>
              <CardDescription className="uppercase tracking-[0.4em] text-xs font-bold text-primary">
                Adjust the levels below to create your perfect scent profile.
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
                  className="w-full max-w-2xl h-24 bg-primary hover:bg-primary/90 text-white rounded-none uppercase tracking-[0.5em] text-sm font-bold shadow-2xl transition-all active:scale-95"
                >
                  {isGenerating ? <Loader2 className="w-6 h-6 mr-6 animate-spin" /> : <Sparkles className="w-6 h-6 mr-6" />}
                  {isGenerating ? "Synthesizing DNA..." : "Generate Scent Summary"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* FULL WIDTH RESULT SECTION */}
          {result && (
            <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000">
              <div className="relative p-12 md:p-24 bg-white shadow-2xl border border-primary/10 overflow-hidden min-h-[500px] flex flex-col justify-center text-center">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -translate-y-48 translate-x-48"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full translate-y-64 -translate-x-64"></div>
                
                <h3 className="font-headline text-5xl md:text-6xl mb-12 relative">Your Fragrance DNA</h3>
                <p className="text-3xl md:text-5xl font-headline italic leading-relaxed text-muted-foreground mb-20 relative max-w-6xl mx-auto">
                  "{result.summary}"
                </p>
                
                <div className="relative flex justify-center">
                  <Link href="/recommendations" className="w-full max-w-xl">
                    <Button size="lg" className="w-full bg-secondary hover:bg-secondary/90 text-white rounded-none h-20 uppercase tracking-[0.4em] text-xs font-bold shadow-xl">
                      View Personalized Recommendations
                      <Send className="w-5 h-5 ml-4" />
                    </Button>
                  </Link>
                </div>
              </div>
              <p className="mt-12 text-center text-[11px] uppercase tracking-[0.4em] text-muted-foreground font-bold italic">
                Your profile is securely saved in the Maroma Cloud.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
