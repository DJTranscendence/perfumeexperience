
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
import { Search, Filter, X, Loader2, Check } from "lucide-react";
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

  useEffect(() => {
    const urlSearch = searchParams.get('search');
    if (urlSearch) {
      setSearchTerm(urlSearch);
    }
  }, [searchParams]);

  const filteredPerfumes = useMemo(() => {
    if (!rawPerfumes) return [];

    // STRICT DEDUPLICATION BY NAME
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

  const FilterSidebar = () => (
    <div className="space-y-10">
      {/* Sleeker Search */}
      <div className="space-y-4">
        <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary/80">Olfactory Search</h4>
        <div className="relative group">
          <Input 
            placeholder="Search essences..." 
            className="pl-10 pr-4 rounded-full border-primary/10 focus-visible:ring-primary/20 bg-white/40 backdrop-blur-sm h-11 text-xs transition-all duration-300 group-hover:bg-white/60"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-primary/40" />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-primary/40 hover:text-primary transition-colors"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      <div className="space-y-8">
        {/* Product Collection - Minimal Checkboxes */}
        <div className="space-y-4">
          <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary/80">Collection</h4>
          <div className="flex flex-col gap-2.5">
            {categoryList.map(cat => (
              <label 
                key={cat} 
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div className={cn(
                  "w-4 h-4 rounded-full border border-primary/20 flex items-center justify-center transition-all duration-300",
                  selectedCategories.includes(cat) ? "bg-primary border-primary" : "bg-transparent group-hover:border-primary/40"
                )}>
                  {selectedCategories.includes(cat) && <Check className="w-2.5 h-2.5 text-white" />}
                </div>
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={selectedCategories.includes(cat)}
                  onChange={() => toggleFilter(selectedCategories, setSelectedCategories, cat)}
                />
                <span className={cn(
                  "text-[11px] uppercase tracking-widest transition-colors",
                  selectedCategories.includes(cat) ? "text-secondary font-bold" : "text-secondary/60 group-hover:text-secondary"
                )}>{cat}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Note Architecture - Compact Tags */}
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary/80">Architecture</h4>
            {selectedFamilies.length > 0 && (
              <button 
                onClick={() => setSelectedFamilies([])}
                className="text-[9px] uppercase tracking-widest text-primary/60 hover:text-primary transition-colors"
              >
                Reset
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {noteCategories.map(cat => (
              <button
                key={cat}
                onClick={() => toggleFilter(selectedFamilies, setSelectedFamilies, cat)}
                className={cn(
                  "px-3 py-1.5 text-[9px] uppercase tracking-[0.15em] transition-all duration-300 border",
                  selectedFamilies.includes(cat) 
                    ? "bg-secondary border-secondary text-white font-bold" 
                    : "bg-white/30 border-primary/5 text-secondary/60 hover:border-primary/20 hover:text-secondary"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Botanical Extracts - Condensed Scroll */}
        <div className="space-y-4">
          <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary/80">Botanicals</h4>
          <ScrollArea className="h-[180px] -mr-4 pr-4">
            <div className="grid grid-cols-1 gap-2">
              {ingredientsList.map(ing => (
                <button
                  key={ing}
                  onClick={() => toggleFilter(selectedIngredients, setSelectedIngredients, ing)}
                  className={cn(
                    "text-left text-[10px] tracking-wide py-1 transition-colors",
                    selectedIngredients.includes(ing) ? "text-primary font-bold" : "text-secondary/50 hover:text-secondary"
                  )}
                >
                  {ing}
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>

      {(selectedFamilies.length > 0 || selectedIngredients.length > 0 || selectedCategories.length > 0 || searchTerm) && (
        <Button 
          variant="outline" 
          className="w-full h-10 rounded-none border-primary/10 text-[10px] uppercase tracking-[0.3em] font-bold text-primary hover:bg-primary/5"
          onClick={() => {
            setSelectedFamilies([]);
            setSelectedIngredients([]);
            setSelectedCategories([]);
            setSearchTerm("");
          }}
        >
          <X className="w-3 h-3 mr-2" />
          Clear All Filters
        </Button>
      )}
    </div>
  );

  return (
    <main className="container mx-auto px-4 py-32">
      <div className="flex flex-col md:flex-row justify-between items-baseline mb-24 gap-6 animate-in fade-in slide-in-from-top-4 duration-1000">
        <div>
          <span className="text-[11px] uppercase tracking-[0.5em] text-primary font-bold mb-4 block">The Maroma Archive</span>
          <h1 className="text-6xl md:text-8xl font-headline tracking-tighter leading-[0.9]">Discovery <br /> Laboratory</h1>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-1">
              Currently Cataloged
            </p>
            <p className="text-2xl font-headline italic text-primary">
              {isLoading ? "..." : `${filteredPerfumes.length} unique essences`}
            </p>
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="md:hidden border-primary/20 text-primary rounded-full h-14 px-8 uppercase tracking-[0.3em] text-[10px] bg-white/50 backdrop-blur-md">
                <Filter className="w-4 h-4 mr-2" />
                Refine Selection
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-background/95 backdrop-blur-2xl w-full sm:max-w-md border-r-primary/10">
              <SheetHeader className="mb-12">
                <SheetTitle className="font-headline text-4xl">Laboratory Filters</SheetTitle>
              </SheetHeader>
              <FilterSidebar />
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-20">
        <aside className="hidden md:block w-64 shrink-0 animate-in fade-in slide-in-from-left-4 duration-1000">
          <div className="sticky top-32">
            <FilterSidebar />
          </div>
        </aside>
        
        <div className="flex-1">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-48 gap-6">
              <Loader2 className="w-12 h-12 animate-spin text-primary opacity-30" />
              <p className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold">Opening the Archives...</p>
            </div>
          ) : filteredPerfumes.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-x-12 gap-y-24 justify-items-center">
              {filteredPerfumes.map(perfume => (
                <PerfumeCard key={perfume.id} perfume={perfume} />
              ))}
            </div>
          ) : (
            <div className="py-48 text-center border border-dashed border-primary/20 bg-white/20 backdrop-blur-sm rounded-[3rem] animate-in zoom-in-95 duration-700">
              <p className="text-3xl italic text-muted-foreground mb-10 font-headline">No unique essences match your parameters.</p>
              <Button 
                variant="outline" 
                className="text-primary border-primary rounded-full uppercase tracking-[0.3em] text-[10px] px-12 h-16 hover:bg-primary hover:text-white transition-all"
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
