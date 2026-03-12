'use client';

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronRight, ChevronLeft, Droplets, Sparkles, FlaskConical, PenTool } from "lucide-react";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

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
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-24 max-w-4xl">
        <div className="text-center mb-20 animate-in fade-in slide-in-from-top-4 duration-700">
          <p className="text-[13px] md:text-[15px] uppercase tracking-[0.5em] text-muted-foreground font-bold mb-6 leading-relaxed">
            Welcome to The <br /> Maroma Perfume Experience
          </p>
          <h1 className="text-6xl md:text-8xl font-headline mb-4 tracking-tight">Create Your Signature Fragrance</h1>
          <p className="text-xs uppercase tracking-[0.5em] text-muted-foreground font-bold">A Guided Sensory Experience</p>
        </div>

        {/* Progress Navigation */}
        <div className="flex justify-center items-center gap-8 md:gap-16 mb-8 relative">
          <div className="absolute top-1/2 left-1/4 right-1/4 h-[1px] bg-primary/20 -z-10"></div>
          {STAGES.map((s, idx) => {
            const Icon = s.icon;
            const isActive = idx === currentStage;
            const isCompleted = idx < currentStage;
            
            return (
              <div 
                key={s.id}
                className="flex flex-col items-center gap-4 group cursor-pointer"
                onClick={() => idx <= currentStage && setCurrentStage(idx)}
              >
                <div 
                  className={cn(
                    "w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all duration-500 shadow-sm",
                    isActive ? "bg-primary border-primary text-white scale-110 shadow-lg" : 
                    isCompleted ? "bg-secondary border-secondary text-white" : 
                    "bg-white border-primary/10 text-primary/30"
                  )}
                >
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Divider below the menu bar */}
        <div className="container mx-auto max-w-2xl mb-24">
          <Separator className="bg-primary/20" />
        </div>

        {/* Stage Content */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-12">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="text-primary font-spartan text-xs uppercase tracking-[0.4em] font-bold mb-4 block">Stage 0{currentStage + 1}</span>
            <h2 className="text-5xl md:text-7xl font-headline mb-2">{stage.title}</h2>
            <h3 className="text-2xl italic text-muted-foreground font-headline">{stage.subtitle}</h3>
          </div>

          <p className="text-xl leading-relaxed text-muted-foreground max-w-2xl animate-in fade-in duration-1000 delay-200">
            {stage.description}
          </p>

          <Card className="w-full p-10 bg-white/50 backdrop-blur-sm border-primary/10 rounded-none shadow-sm text-left relative overflow-hidden group animate-in zoom-in-95 duration-700">
            <div className="absolute top-0 left-0 w-1 h-full bg-primary/40"></div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary mb-6 flex items-center gap-3">
              <FlaskConical className="w-4 h-4" />
              Workshop Instructions
            </h4>
            <p className="text-lg italic text-secondary leading-relaxed font-headline">
              "{stage.instructions}"
            </p>
          </Card>

          {/* Scent Selection Grid */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
            {stage.options.map((option) => (
              <button
                key={option}
                onClick={() => handleSelect(option)}
                className={cn(
                  "p-8 text-center border transition-all duration-500 relative overflow-hidden group",
                  selections[stage.id] === option 
                    ? "bg-secondary border-secondary text-white shadow-xl scale-[1.02]" 
                    : "bg-white/40 border-primary/10 hover:border-primary/40 text-foreground"
                )}
              >
                <div className="relative z-10">
                  <span className="font-headline text-2xl tracking-wider uppercase">{option}</span>
                </div>
                {selections[stage.id] === option && (
                  <Sparkles className="absolute top-4 right-4 w-4 h-4 text-primary animate-pulse" />
                )}
              </button>
            ))}
          </div>

          {/* Navigation Controls */}
          <div className="flex flex-col sm:flex-row gap-6 w-full pt-16">
            <Button 
              variant="outline"
              disabled={currentStage === 0}
              onClick={() => setCurrentStage(prev => prev - 1)}
              className="flex-1 h-16 rounded-none border-primary/20 hover:border-primary text-primary uppercase tracking-[0.3em] text-[10px] font-bold"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous Stage
            </Button>
            <Button 
              disabled={currentStage === STAGES.length - 1}
              onClick={() => setCurrentStage(prev => prev + 1)}
              className="flex-1 h-16 rounded-none bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-[0.3em] text-[10px] shadow-lg shadow-primary/20"
            >
              Next Stage
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </main>

      <footer className="py-24 border-t border-primary/5 text-center bg-white/20">
        <div className="container mx-auto px-4">
          <div className="w-12 h-[1px] bg-primary/30 mx-auto mb-8"></div>
          <p className="text-[10px] uppercase tracking-[0.6em] text-muted-foreground font-bold">
            Maroma Signature Workshop • Proprietary Alchemy Protocol
          </p>
        </div>
      </footer>
    </div>
  );
}
