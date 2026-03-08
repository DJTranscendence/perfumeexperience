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

  // Load existing profile if available
  useEffect(() => {
    if (user && db) {
      const docRef = doc(db, "users", user.uid, "userProfile");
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
      // 1. Ensure user is signed in
      if (!user) {
        initiateAnonymousSignIn(auth);
        // We'll wait for the next render where user is available or just proceed with AI first
      }

      // 2. Generate AI summary
      const summary = await generateScentProfileSummary(profile);
      setResult(summary);

      // 3. Save to Firestore if user is available now
      if (user && db) {
        const userProfileRef = doc(db, "users", user.uid, "userProfile");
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
        // Fallback for immediate UI feedback if auth hasn't settled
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

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-16 max-w-5xl">
        <div className="text-center mb-16">
          <span className="text-sm uppercase tracking-[0.3em] text-secondary mb-2 block">Olfactory Identity</span>
          <h1 className="text-5xl md:text-6xl font-headline mb-4">Maroma YOU</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Define your ideal fragrance DNA. Our AI will analyze your sensory preferences 
            to describe your unique scent persona.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <Card className="rounded-none border-primary/20 shadow-none bg-white/50 backdrop-blur-sm p-8">
            <CardHeader className="px-0 pt-0 mb-8">
              <CardTitle className="font-headline text-2xl">Preference Sliders</CardTitle>
              <CardDescription>Adjust the balances to reflect your perfect scent profile.</CardDescription>
            </CardHeader>
            <CardContent className="px-0 space-y-12">
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm uppercase tracking-widest font-bold">
                  <span>Freshness</span>
                  <span className="text-primary">{profile.freshness}%</span>
                </div>
                <Slider 
                  value={[profile.freshness]} 
                  onValueChange={(val) => handleSliderChange("freshness", val)} 
                  max={100} step={1} 
                  className="py-4"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground uppercase tracking-wider italic">
                  <span>Deep / Dark</span>
                  <span>Light / Crisp</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm uppercase tracking-widest font-bold">
                  <span>Warmth</span>
                  <span className="text-primary">{profile.warmth}%</span>
                </div>
                <Slider 
                  value={[profile.warmth]} 
                  onValueChange={(val) => handleSliderChange("warmth", val)} 
                  max={100} step={1} 
                  className="py-4"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground uppercase tracking-wider italic">
                  <span>Cool / Breezy</span>
                  <span>Amber / Solar</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm uppercase tracking-widest font-bold">
                  <span>Sweetness</span>
                  <span className="text-primary">{profile.sweetness}%</span>
                </div>
                <Slider 
                  value={[profile.sweetness]} 
                  onValueChange={(val) => handleSliderChange("sweetness", val)} 
                  max={100} step={1} 
                  className="py-4"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground uppercase tracking-wider italic">
                  <span>Dry / Sharp</span>
                  <span>Honeyed / Gourmand</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm uppercase tracking-widest font-bold">
                  <span>Earthiness</span>
                  <span className="text-primary">{profile.earthiness}%</span>
                </div>
                <Slider 
                  value={[profile.earthiness]} 
                  onValueChange={(val) => handleSliderChange("earthiness", val)} 
                  max={100} step={1} 
                  className="py-4"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground uppercase tracking-wider italic">
                  <span>Airy / Synthetic</span>
                  <span>Rooted / Forest-like</span>
                </div>
              </div>

              <Button 
                onClick={handleGenerate} 
                disabled={isGenerating || isUserLoading}
                className="w-full h-14 bg-primary hover:bg-primary/90 text-white rounded-none uppercase tracking-widest text-xs font-bold"
              >
                {isGenerating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
                {isGenerating ? "Synthesizing DNA..." : "Generate Scent Summary"}
              </Button>
            </CardContent>
          </Card>

          <div className="lg:sticky lg:top-32 space-y-8">
            {result ? (
              <div className="animate-in fade-in slide-in-from-right-8 duration-700">
                <div className="relative p-12 bg-white shadow-xl border border-primary/10 overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -translate-y-12 translate-x-12"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/5 rounded-full translate-y-16 -translate-x-16"></div>
                  
                  <h3 className="font-headline text-3xl mb-8 relative">Your Fragrance DNA</h3>
                  <p className="text-xl font-headline italic leading-relaxed text-muted-foreground mb-12 relative">
                    "{result.summary}"
                  </p>
                  
                  <Link href="/recommendations">
                    <Button size="lg" className="w-full bg-secondary hover:bg-secondary/90 text-white rounded-none h-14 uppercase tracking-widest text-xs">
                      View Personalized Recommendations
                      <Send className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
                <p className="mt-8 text-center text-sm text-muted-foreground italic">
                  Your profile is securely saved in the Maroma Cloud.
                </p>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-primary/20 bg-primary/5 min-h-[400px]">
                <Sparkles className="w-12 h-12 text-primary/30 mb-6" />
                <h3 className="font-headline text-2xl mb-4 text-primary/60">Discovery Pending</h3>
                <p className="text-muted-foreground">
                  Adjust the sliders and click generate to reveal your personalized olfactory identity.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
