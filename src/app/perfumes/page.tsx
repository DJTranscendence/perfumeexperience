
"use client";

import { Header } from "@/components/layout/Header";
import { noteCategories, ingredientsList, categoryList } from "@/data/perfumes";
import { PerfumeCard } from "@/components/perfumes/PerfumeCard";
import { useState, useMemo, useEffect, Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Search, Filter, X, Loader2, Check, ChevronUp, ChevronDown } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

function DiscoveryContent() {
  const db = useFirestore();
  const searchParams = useSearchParams();
  const perfumesQuery = useMemoFirebase(() => collection(db, 'perfumes'), [db]);
  const { data: rawPerfumes, isLoading } = useCollection(perfumesQuery);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFamilies, setSelectedFamilies] = useState<string[]>([]);
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const urlSearch = searchParams.get('search');
    if (urlSearch) {
      setSearchTerm(urlSearch);
      setShowFilters(true);
    }
  }, [searchParams]);

  const filteredPerfumes = useMemo(() => {
    if (!rawPerfumes) return [];

    const uniqueMap = new Map();
    rawPerfumes.forEach(p => {
      const normalizedName = (p.name || "").toLowerCase().trim();
      if (!uniqueMap.has(normalizedName)) {
        uniqueMap.set(normalizedName, p);
      }
    });
    const uniquePerfumes = Array.from(uniqueMap.values());

    return uniquePerfumes.filter(perfume => {
      const searchKeywords = searchTerm.toLowerCase().split(/[\s&%]+/).filter(k => k.length > 0);
      
      const name = (perfume.name || "").toLowerCase();
      const desc = (perfume.description || "").toLowerCase();
      const category = (perfume.category || "").toLowerCase();
      const families = (perfume.noteFamilies || []).map(f => f.toLowerCase());
      const ing = (perfume.ingredients || []).map(i => i.toLowerCase());
      
      const allText = [name, desc, category, ...families, ...ing].join(" ");

      const matchesSearch = searchKeywords.length === 0 || 
                            searchKeywords.every(keyword => allText.includes(keyword));
      
      const matchesFamily = selectedFamilies.length === 0 || 
                            selectedFamilies.some(f => families.includes(f.toLowerCase()));
      
      const matchesIngredient = selectedIngredients.length === 0 || 
                                selectedIngredients.some(i => 
                                  ing.some(note => note.toLowerCase().includes(i.toLowerCase()))
                                );
      
      const matchesCategory = selectedCategories.length === 0 || 
                              selectedCategories.includes(perfume.category);

      return matchesSearch && matchesFamily && matchesIngredient && matchesCategory;
    });
  }, [searchTerm, selectedFamilies, selectedIngredients, selectedCategories, rawPerfumes]);

  const toggleFilter = (list: string[], setList: (val: string[]) => void, item: string) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const FilterPanel = ({ horizontal = false }: { horizontal?: boolean }) => (
    <div className={cn(
      "bg-white/30 backdrop-blur-2xl border border-white/40 shadow-2xl shadow-primary/5",
      horizontal 
        ? "w-full py-3 px-6 rounded-2xl flex flex-col md:flex-row items-center gap-6" 
        : "p-8 rounded-[2.5rem] space-y-10"
    )}>
      {/* 1. Compact Search */}
      <div className={cn("relative group", horizontal ? "w-full md:w-64" : "space-y-4 w-full")}>
        {!horizontal && <h4 className="text-[11px] uppercase tracking-[0.4em] font-bold text-primary drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">Olfactory Search</h4>}
        <div className="relative">
          <Input 
            placeholder="Search essences..." 
            className={cn(
              "rounded-full border-primary/10 focus-visible:ring-primary/20 bg-white/40 backdrop-blur-sm transition-all duration-300 group-hover:bg-white/60 shadow-[inset_0_1px_3px_rgba(0,0,0,0.05)]",
              horizontal ? "h-9 text-[10px] pl-8 pr-8" : "h-12 text-xs pl-10 pr-10"
            )}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className={cn("absolute left-3 top-1/2 -translate-y-1/2 text-primary/60", horizontal ? "w-3 h-3" : "w-4 h-4")} />
          {searchTerm && (
            <button onClick={() => setSearchTerm("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-primary/40 hover:text-primary transition-colors">
              <X className={cn(horizontal ? "w-2.5 h-2.5" : "w-3.5 h-3.5")} />
            </button>
          )}
        </div>
      </div>

      <div className={cn("flex flex-col gap-6", horizontal ? "flex-1 md:flex-row md:items-center overflow-hidden" : "w-full")}>
        {/* 2. Collection Bar */}
        <div className={cn("flex items-center gap-4", horizontal ? "border-l border-primary/10 pl-6 shrink-0" : "flex-col items-start space-y-4")}>
          {!horizontal && <h4 className="text-[11px] uppercase tracking-[0.4em] font-bold text-primary drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">Collection</h4>}
          <div className="flex flex-wrap gap-3">
            {categoryList.map(cat => (
              <label key={cat} className="flex items-center gap-2 cursor-pointer group">
                <div className={cn(
                  "rounded-full border border-primary/20 flex items-center justify-center transition-all duration-300",
                  horizontal ? "w-4 h-4" : "w-5 h-5",
                  selectedCategories.includes(cat) ? "bg-primary border-primary shadow-lg" : "bg-white/20 group-hover:border-primary/40 shadow-inner"
                )}>
                  {selectedCategories.includes(cat) && <Check className={cn("text-white", horizontal ? "w-2 h-2" : "w-3 h-3")} />}
                </div>
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={selectedCategories.includes(cat)}
                  onChange={() => toggleFilter(selectedCategories, setSelectedCategories, cat)}
                />
                <span className={cn(
                  "uppercase tracking-[0.15em] transition-colors whitespace-nowrap font-bold",
                  horizontal ? "text-[9px]" : "text-[11px]",
                  selectedCategories.includes(cat) ? "text-secondary" : "text-secondary/60 group-hover:text-secondary"
                )}>{cat}</span>
              </label>
            ))}
          </div>
        </div>

        {/* 3. Architecture Bar */}
        <div className={cn("flex items-center gap-4", horizontal ? "border-l border-primary/10 pl-6 overflow-hidden" : "flex-col items-start space-y-4")}>
          {!horizontal && <h4 className="text-[11px] uppercase tracking-[0.4em] font-bold text-primary drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">Architecture</h4>}
          <div className={cn("flex items-center gap-2", horizontal ? "overflow-x-auto no-scrollbar pb-1" : "flex-wrap")}>
            {noteCategories.map(cat => (
              <button
                key={cat}
                onClick={() => toggleFilter(selectedFamilies, setSelectedFamilies, cat)}
                className={cn(
                  "px-3 py-1.5 uppercase tracking-[0.2em] transition-all duration-300 border rounded-md font-bold whitespace-nowrap",
                  horizontal ? "text-[8px]" : "text-[9px]",
                  selectedFamilies.includes(cat) 
                    ? "bg-secondary border-secondary text-white shadow-md scale-[1.02]" 
                    : "bg-white/30 border-white/20 text-secondary/60 hover:border-primary/20 hover:text-secondary shadow-inner"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Compact Actions */}
      {(selectedFamilies.length > 0 || selectedCategories.length > 0 || searchTerm) && (
        <div className={cn(horizontal ? "pl-4 border-l border-primary/10" : "pt-4 w-full flex justify-center")}>
          <Button 
            variant="ghost" 
            size="sm"
            className="h-8 rounded-full text-[9px] uppercase tracking-[0.2em] font-bold text-primary/60 hover:text-primary hover:bg-primary/5 px-4"
            onClick={() => {
              setSelectedFamilies([]);
              setSelectedIngredients([]);
              setSelectedCategories([]);
              setSearchTerm("");
            }}
          >
            <X className="w-3 h-3 mr-2" />
            Reset
          </Button>
        </div>
      )}
    </div>
  );

  return (
    <main className="container mx-auto px-4 py-32">
      {/* Framed Discovery Header */}
      <div className="mb-12 bg-white/30 backdrop-blur-2xl border border-white/40 shadow-2xl rounded-[2.5rem] p-10 md:p-12 animate-in fade-in slide-in-from-top-4 duration-1000">
        <div className="flex flex-col md:flex-row justify-between items-baseline gap-8">
          <div className="flex flex-col items-start">
            <span className="text-[11px] uppercase tracking-[0.5em] text-primary font-bold mb-6 block drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">The Maroma Archive</span>
            <h1 className="text-6xl md:text-8xl font-headline tracking-tight leading-[0.85] text-secondary">Discovery <br /> Laboratory</h1>
          </div>
          
          <div className="flex flex-col md:items-end gap-6">
            <div className="text-left md:text-right">
              <p className="text-2xl md:text-3xl font-headline italic text-primary drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                {isLoading ? "Consulting Archives..." : `${filteredPerfumes.length} Unique Fragrances Found`}
              </p>
            </div>
            
            <Button 
              onClick={() => setShowFilters(!showFilters)}
              variant="outline" 
              className="border-primary/20 text-primary rounded-full h-14 px-10 uppercase tracking-[0.3em] text-[10px] bg-white/50 backdrop-blur-md shadow-lg transition-all hover:bg-primary hover:text-white group font-bold"
            >
              {showFilters ? <ChevronUp className="w-4 h-4 mr-2" /> : <Filter className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />}
              {showFilters ? "Close Discovery Lab" : "Refine Selection"}
            </Button>
          </div>
        </div>
      </div>

      {/* COLLAPSIBLE NARROW BAR */}
      {showFilters && (
        <div className="hidden md:block mb-16 animate-in fade-in slide-in-from-top-4 duration-500 ease-out fill-mode-both">
          <FilterPanel horizontal />
        </div>
      )}

      {/* MOBILE SHEET TRIGGER (Kept for responsive continuity) */}
      <div className="md:hidden flex justify-end mb-8">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="border-primary/20 text-primary rounded-full h-12 px-8 uppercase tracking-[0.3em] text-[10px] bg-white/50 backdrop-blur-md shadow-lg">
              <Filter className="w-4 h-4 mr-2" />
              Laboratory Refinement
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="bg-background/95 backdrop-blur-2xl w-full sm:max-w-md border-r-primary/10 p-0 overflow-hidden">
            <div className="h-full overflow-y-auto p-8">
              <SheetHeader className="mb-12">
                <SheetTitle className="font-headline text-4xl">Laboratory Filters</SheetTitle>
              </SheetHeader>
              <FilterPanel />
            </div>
          </SheetContent>
        </Sheet>
      </div>
      
      <div className="flex flex-col gap-12">
        <div className="flex-1">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-48 gap-6">
              <Loader2 className="w-12 h-12 animate-spin text-primary opacity-30" />
              <p className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">Opening the Archives...</p>
            </div>
          ) : filteredPerfumes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-24 justify-items-center">
              {filteredPerfumes.map(perfume => (
                <PerfumeCard key={perfume.id} perfume={perfume} />
              ))}
            </div>
          ) : (
            <div className="py-48 text-center border border-dashed border-primary/20 bg-white/20 backdrop-blur-sm rounded-[3rem] animate-in zoom-in-95 duration-700">
              <p className="text-3xl italic text-muted-foreground mb-10 font-headline">No unique essences match your parameters.</p>
              <Button 
                variant="outline" 
                className="text-primary border-primary rounded-full uppercase tracking-[0.3em] text-[10px] px-12 h-16 hover:bg-primary hover:text-white transition-all shadow-lg"
                onClick={() => {
                  setSelectedFamilies([]);
                  setSelectedIngredients([]);
                  setSelectedCategories([]);
                  setSearchTerm("");
                }}
              >
                Reset Laboratory
              </Button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default function PerfumeDiscovery() {
  return (
    <div className="min-h-screen bg-transparent">
      <Header />
      <Suspense fallback={<div className="flex justify-center py-32"><Loader2 className="animate-spin text-primary" /></div>}>
        <DiscoveryContent />
      </Suspense>
    </div>
  );
}
