
'use client';

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronRight, ChevronLeft, Droplets, Sparkles, FlaskConical, PenTool } from "lucide-react";
import { cn } from "@/lib/utils";

const STAGES = [
  {
    id: "base",
    title: "The Foundation",
    subtitle: "Base Notes",
    icon: FlaskConical,
    description: "These are the richest, longest-lasting scents that anchor your perfume. Choose a profile that resonates with your core.",
    instructions: "Measure 30ml of your chosen Base Essence. Pour carefully into your blending vessel.",
    options: ["Patchouli & Cedar", "Warm Amber", "Sandalwood", "Deep Musk"]
  },
  {
    id: "heart",
    title: "The Soul",
    subtitle: "Heart Notes",
    icon: Droplets,
    description: "The heart notes emerge after the first impression. They provide body and personality to your blend.",
    instructions: "Measure 20ml of your selected Heart Essence. Add to the base and swirl gently in a clockwise motion.",
    options: ["Night Jasmine", "Wild Rose", "Ylang Ylang", "Spicy Cardamom"]
  },
  {
    id: "top",
    title: "The Sparkle",
    subtitle: "Top Notes",
    icon: Sparkles,
    description: "The first encounter. These light, volatile notes provide the initial burst of character.",
    instructions: "Measure 10ml of your chosen Top Essence. Add as the final aromatic layer.",
    options: ["Orange Blossom", "Zesty Bergamot", "Fresh Lavender", "Green Tea"]
  },
  {
    id: "finish",
    title: "Final Alchemy",
    subtitle: "Personalization",
    icon: PenTool,
    description: "Your signature scent is nearly complete. It's time to name your creation and finalize the blend.",
    instructions: "Cap your vessel and shake gently for 30 seconds. Allow the molecules to bond for 5 minutes before your first spray.",
    options: ["Labeling", "Packaging", "Registration"]
  }
];

export default function SignatureFragranceWorkshop() {
  const [currentStage, setCurrentStage] = useState(0);
  const [selections, setSelections] = useState<Record<string, string>>({});

  const stage = STAGES[currentStage];

  const handleSelect = (option: string) => {
    setSelections(prev => ({ ...prev, [stage.id]: option }));
  };

  return (
    <div className="min-h-screen bg-[#F9F5ED]">
      <Header />
      
      <main className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-sm uppercase tracking-[0.4em] text-secondary/60 mb-2 block">Olfactory Workshop</span>
          <h1 className="text-5xl md:text-7xl font-headline">Create Your Signature</h1>
          <p className="mt-4 text-muted-foreground uppercase tracking-widest text-xs font-bold">A Guided Sensory Experience</p>
        </div>

        {/* Progress Bar */}
        <div className="flex justify-between items-center max-w-2xl mx-auto mb-16 relative">
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-primary/20 -z-10"></div>
          {STAGES.map((s, idx) => (
            <div 
              key={s.id}
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-500",
                idx <= currentStage ? "bg-primary border-primary text-white" : "bg-white border-primary/20 text-primary/30"
              )}
            >
              <s.icon className="w-5 h-5" />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Instructions Column */}
          <div className="animate-in fade-in slide-in-from-left-8 duration-700">
            <span className="text-primary font-spartan text-xs uppercase tracking-[0.3em] font-bold mb-4 block">Stage 0{currentStage + 1}</span>
            <h2 className="text-4xl md:text-5xl font-headline mb-2">{stage.title}</h2>
            <h3 className="text-xl italic text-muted-foreground font-headline mb-8">{stage.subtitle}</h3>
            
            <p className="text-lg leading-relaxed text-muted-foreground mb-10">
              {stage.description}
            </p>

            <Card className="p-8 bg-white/40 border-primary/10 rounded-none mb-10">
              <h4 className="text-xs uppercase tracking-widest font-bold text-secondary mb-4 flex items-center gap-2">
                < FlaskConical className="w-4 h-4 text-primary" />
                Workshop Instructions
              </h4>
              <p className="italic text-muted-foreground">
                {stage.instructions}
              </p>
            </Card>

            <div className="flex gap-4">
              <Button 
                variant="outline"
                disabled={currentStage === 0}
                onClick={() => setCurrentStage(prev => prev - 1)}
                className="flex-1 h-14 rounded-full border-primary/20 hover:border-primary text-primary"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
              <Button 
                disabled={currentStage === STAGES.length - 1}
                onClick={() => setCurrentStage(prev => prev + 1)}
                className="flex-1 h-14 rounded-full bg-primary hover:bg-primary/90 text-secondary font-bold uppercase tracking-widest text-xs"
              >
                Next Stage
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>

          {/* Selection Column */}
          <div className="grid grid-cols-1 gap-4 animate-in fade-in slide-in-from-right-8 duration-700">
            {stage.options.map((option) => (
              <button
                key={option}
                onClick={() => handleSelect(option)}
                className={cn(
                  "p-8 text-left border transition-all duration-300 group relative overflow-hidden",
                  selections[stage.id] === option 
                    ? "bg-secondary border-secondary text-white shadow-xl" 
                    : "bg-white/50 border-primary/10 hover:border-primary text-foreground"
                )}
              >
                <div className="relative z-10 flex justify-between items-center">
                  <span className="font-headline text-2xl uppercase tracking-wider">{option}</span>
                  {selections[stage.id] === option && <Sparkles className="w-5 h-5 text-primary" />}
                </div>
                {selections[stage.id] === option && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full translate-x-16 -translate-y-16 blur-xl"></div>
                )}
              </button>
            ))}
          </div>
        </div>
      </main>

      <footer className="py-12 border-t border-primary/10 text-center">
        <p className="text-[10px] uppercase tracking-[0.5em] text-muted-foreground">
          Maroma Signature Workshop • Proprietary Alchemy Protocol
        </p>
      </footer>
    </div>
  );
}
