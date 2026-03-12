'use client';

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronRight, ChevronLeft, Droplets, Sparkles, FlaskConical, PenTool, CheckCircle2, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

const SCENT_COLORS: Record<string, string> = {
  "Patchouli & Cedar": "bg-[#E2E8D5] border-[#C4CDA8] text-secondary",
  "Warm Amber": "bg-[#F9E9D5] border-[#EAD0B2] text-secondary",
  "Sandalwood": "bg-[#F2E4D8] border-[#DBC1AF] text-secondary",
  "Deep Musk": "bg-[#E3E6E8] border-[#C9CED2] text-secondary",
  "Night Jasmine": "bg-[#EAE4F2] border-[#D1C4E9] text-secondary",
  "Wild Rose": "bg-[#F2E4E8] border-[#D1BEE1] text-secondary",
  "Ylang Ylang": "bg-[#FDF6D5] border-[#EAE1A8] text-secondary",
  "Spicy Cardamom": "bg-[#E0F2F1] border-[#B2DFDB] text-secondary",
  "Orange Blossom": "bg-[#FBE9E7] border-[#FFCCBC] text-secondary",
  "Zesty Bergamot": "bg-[#F1F8E9] border-[#DCEDC8] text-secondary",
  "Fresh Lavender": "bg-[#F3E5F5] border-[#D1C4E9] text-secondary",
  "Green Tea": "bg-[#E8F5E9] border-[#C8E6C9] text-secondary",
  "Labeling": "bg-neutral-100 border-neutral-200",
  "Packaging": "bg-neutral-100 border-neutral-200",
  "Registration": "bg-neutral-100 border-neutral-200",
};

const STAGES = [
  {
    id: "base",
    title: "The Foundation",
    subtitle: "Base Notes",
    icon: FlaskConical,
    description: "These are the richest, longest-lasting scents that anchor your perfume. Choose a profile that resonates with your core.",
    instructions: "Measure 30ml of your chosen Base Essence. Pour carefully into your blending vessel.",
    options: ["Patchouli & Cedar", "Warm Amber", "Sandalwood", "Deep Musk"],
    color: "bg-secondary",
    accent: "text-secondary",
    bgAccent: "bg-secondary/10",
    border: "border-secondary/30",
    iconColor: "text-slate-800",
    iconBg: "bg-slate-100",
  },
  {
    id: "heart",
    title: "The Soul",
    subtitle: "Heart Notes",
    icon: Droplets,
    description: "The heart notes emerge after the first impression. They provide body and personality to your blend.",
    instructions: "Measure 20ml of your selected Heart Essence. Add to the base and swirl gently in a clockwise motion.",
    options: ["Night Jasmine", "Wild Rose", "Ylang Ylang", "Spicy Cardamom"],
    color: "bg-[#8B5E3C]",
    accent: "text-[#8B5E3C]",
    bgAccent: "bg-[#8B5E3C]/10",
    border: "border-[#8B5E3C]/30",
    iconColor: "text-amber-800",
    iconBg: "bg-amber-50",
  },
  {
    id: "top",
    title: "The Sparkle",
    subtitle: "Top Notes",
    icon: Sparkles,
    description: "The first encounter. These light, volatile notes provide the initial burst of character.",
    instructions: "Measure 10ml of your chosen Top Essence. Add as the final aromatic layer.",
    options: ["Orange Blossom", "Zesty Bergamot", "Fresh Lavender", "Green Tea"],
    color: "bg-primary",
    accent: "text-primary",
    bgAccent: "bg-primary/10",
    border: "border-primary/30",
    iconColor: "text-primary",
    iconBg: "bg-primary/5",
  },
  {
    id: "finish",
    title: "Final Alchemy",
    subtitle: "Finish",
    icon: PenTool,
    description: "Your signature scent is nearly complete. It's time to name your creation and finalize the blend.",
    instructions: "Cap your vessel and shake gently for 30 seconds. Allow the molecules to bond for 5 minutes before your first spray.",
    options: ["Labeling", "Packaging", "Registration"],
    color: "bg-neutral-800",
    accent: "text-neutral-800",
    bgAccent: "bg-neutral-800/10",
    border: "border-neutral-800/30",
    iconColor: "text-neutral-600",
    iconBg: "bg-neutral-100",
  }
];

export default function SignatureFragranceWorkshop() {
  const [currentStage, setCurrentStage] = useState(0);
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const stage = STAGES[currentStage];

  const handleSelect = (option: string) => {
    setSelections(prev => ({ ...prev, [stage.id]: option }));
  };

  const handleNext = () => {
    if (currentStage === STAGES.length - 1) {
      setIsCompleted(true);
    } else {
      setCurrentStage(prev => prev + 1);
    }
  };

  const handleRestart = () => {
    setCurrentStage(0);
    setSelections({});
    setIsCompleted(false);
  };

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-32 max-w-2xl text-center">
          <div className="flex justify-center mb-8">
            <div className="w-24 h-24 bg-[#2D5A27]/10 text-[#2D5A27] rounded-full flex items-center justify-center animate-in zoom-in-95 duration-500">
              <CheckCircle2 className="w-12 h-12" />
            </div>
          </div>
          <h1 className="text-6xl font-headline mb-6">Alchemy Complete</h1>
          <p className="text-xl text-muted-foreground mb-12 italic leading-relaxed">
            "Your signature blend is being recorded in our master archives. The molecules are currently bonding to create your unique sensory fingerprint."
          </p>
          
          <Card className="p-8 mb-12 bg-white/60 border-primary/10 rounded-[2rem] text-left">
            <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-primary mb-6">Your Formula</h3>
            <div className="space-y-4">
              {STAGES.map(s => (
                <div key={s.id} className="flex justify-between items-center border-b border-primary/5 pb-2">
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">{s.subtitle}</span>
                  <span className="font-headline text-lg">{selections[s.id] || "Pure Essence"}</span>
                </div>
              ))}
            </div>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              onClick={handleRestart}
              variant="outline"
              className="flex-1 h-16 rounded-full border-primary text-primary hover:bg-primary/5 uppercase tracking-[0.3em] text-[10px] font-bold"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              New Blend
            </Button>
            <Button 
              className="flex-1 h-16 rounded-full bg-[#2D5A27] hover:bg-[#23471E] text-white font-bold uppercase tracking-[0.3em] text-[10px] shadow-lg"
            >
              Request a Sample
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-24 max-w-4xl">
        <div className="text-center mb-20 animate-in fade-in slide-in-from-top-4 duration-700">
          <p className="text-[13px] md:text-[15px] uppercase tracking-[0.5em] text-muted-foreground font-bold mb-6 leading-relaxed">
            Welcome to The <br /> Maroma Perfume Experience
          </p>
          <h1 className="text-6xl md:text-8xl font-headline mb-4 tracking-tight">Signature Workshop</h1>
          <p className="text-xs uppercase tracking-[0.5em] text-muted-foreground font-bold">A Guided Sensory Experience</p>
        </div>

        {/* Progress Navigation */}
        <div className="flex justify-center items-start gap-6 md:gap-12 mb-16 relative">
          <div className="absolute top-[4.25rem] left-1/4 right-1/4 h-[1px] bg-primary/20 -z-10"></div>
          {STAGES.map((s, idx) => {
            const Icon = s.icon;
            const isActive = idx === currentStage;
            const isCompletedStage = idx < currentStage;
            
            return (
              <div 
                key={s.id}
                className="flex flex-col items-center gap-3 group cursor-pointer w-20 md:w-24"
                onClick={() => idx <= currentStage && setCurrentStage(idx)}
              >
                <span className={cn(
                  "text-[9px] md:text-[10px] uppercase tracking-widest font-bold transition-colors duration-500",
                  isActive ? s.accent : "text-muted-foreground/30"
                )}>
                  Stage {idx + 1}
                </span>
                
                <div 
                  className={cn(
                    "w-14 h-14 rounded-full flex items-center justify-center border transition-all duration-500 shadow-sm",
                    isActive ? `${s.color} border-transparent text-white scale-110 shadow-lg` : 
                    isCompletedStage ? "bg-secondary border-secondary text-white" : 
                    cn(s.iconBg, "border-primary/10", s.iconColor)
                  )}
                >
                  <Icon className="w-5 h-5" />
                </div>
                
                <span className={cn(
                  "text-[9px] md:text-[10px] uppercase tracking-widest font-bold text-center leading-tight transition-colors duration-500",
                  isActive ? s.accent : "text-muted-foreground/60"
                )}>
                  {s.subtitle}
                </span>
              </div>
            );
          })}
        </div>

        <div className="container mx-auto max-w-2xl mb-12">
          <Separator className="bg-primary/20" />
        </div>

        {/* Stage Content Card */}
        <Card className="p-8 md:p-12 bg-white/40 backdrop-blur-md border-primary/10 rounded-[2rem] shadow-xl shadow-primary/5 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="flex flex-col items-center text-center space-y-8">
            <div className="space-y-2">
              <span className={cn("text-[10.5px] uppercase tracking-[0.4em] font-bold mb-4 block", stage.accent)}>Stage 0{currentStage + 1}</span>
              <h2 className="text-5xl md:text-7xl font-headline">{stage.title}</h2>
              <h3 className="text-2xl italic text-muted-foreground font-headline">{stage.subtitle}</h3>
            </div>

            <p className="text-xl leading-relaxed text-muted-foreground max-w-2xl">
              {stage.description}
            </p>

            <Card className={cn("w-full p-8 border-none rounded-2xl shadow-none text-left relative overflow-hidden group", stage.bgAccent)}>
              <div className={cn("absolute top-0 left-0 w-1.5 h-full", stage.color)}></div>
              <h4 className={cn("text-[10px] uppercase tracking-[0.3em] font-bold mb-4 flex items-center gap-3", stage.accent)}>
                <FlaskConical className="w-4 h-4" />
                Workshop Instructions
              </h4>
              <p className="text-lg italic text-secondary leading-relaxed font-headline">
                "{stage.instructions}"
              </p>
            </Card>

            {/* Scent Selection Grid */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {stage.options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleSelect(option)}
                  className={cn(
                    "p-8 text-center border transition-all duration-500 relative overflow-hidden group shadow-sm rounded-2xl",
                    selections[stage.id] === option 
                      ? `${stage.color} border-transparent text-white shadow-xl scale-[1.02]` 
                      : cn(
                          "hover:shadow-md hover:scale-[1.01] transition-transform",
                          SCENT_COLORS[option] || "bg-white border-primary/10"
                        )
                  )}
                >
                  <div className="relative z-10">
                    <span className="font-headline text-2xl tracking-wider uppercase">{option}</span>
                  </div>
                  {selections[stage.id] === option && (
                    <Sparkles className="absolute top-4 right-4 w-4 h-4 text-white/50 animate-pulse" />
                  )}
                </button>
              ))}
            </div>

            {/* Navigation Controls */}
            <div className="flex flex-col sm:flex-row gap-6 w-full pt-8">
              <Button 
                variant="ghost"
                disabled={currentStage === 0}
                onClick={() => setCurrentStage(prev => prev - 1)}
                className="flex-1 h-16 rounded-full bg-neutral-200 text-black hover:bg-neutral-300 uppercase tracking-[0.3em] text-[10px] font-bold transition-all shadow-md disabled:opacity-30"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous Stage
              </Button>
              <Button 
                onClick={handleNext}
                className={cn(
                  "flex-1 h-16 rounded-full text-white font-bold uppercase tracking-[0.3em] text-[10px] shadow-lg transition-all active:scale-95",
                  "bg-[#2D5A27] hover:bg-[#23471E] shadow-[#2D5A27]/20"
                )}
              >
                {currentStage === STAGES.length - 1 ? "Complete Blend" : "Next Stage"}
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </Card>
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
