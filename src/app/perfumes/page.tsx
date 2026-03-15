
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
    <div className="space-y-10 bg-white/30 backdrop-blur-2xl border border-white/40 p-6 rounded-[2.5rem] shadow-2xl shadow-primary/5">
      {/* Sleeker Search with Recessed Inner Shadow */}
      <div className="space-y-4">
        <h4 className="text-[11px] uppercase tracking-[0.4em] font-bold text-primary drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)]">Olfactory Search</h4>
        <div className="relative group">
          <div className="absolute inset-0 rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)] pointer-events-none z-10" />
          <Input 
            placeholder="Search essences..." 
            className="pl-10 pr-10 rounded-full border-primary/10 focus-visible:ring-primary/20 bg-white/40 backdrop-blur-sm h-12 text-xs transition-all duration-300 group-hover:bg-white/60"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/60" />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-primary/40 hover:text-primary transition-colors z-20"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="space-y-8">
        {/* Product Collection */}
        <div className="space-y-4">
          <h4 className="text-[11px] uppercase tracking-[0.4em] font-bold text-primary drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)]">Collection</h4>
          <div className="flex flex-col gap-3">
            {categoryList.map(cat => (
              <label 
                key={cat} 
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div className={cn(
                  "w-5 h-5 rounded-full border border-primary/20 flex items-center justify-center transition-all duration-300 shadow-[inset_0_1px_2px_rgba(0,0,0,0.1)]",
                  selectedCategories.includes(cat) ? "bg-primary border-primary shadow-[0_2px_4px_rgba(0,0,0,0.2)]" : "bg-white/20 group-hover:border-primary/40"
                )}>
                  {selectedCategories.includes(cat) && <Check className="w-3 h-3 text-white" />}
                </div>
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={selectedCategories.includes(cat)}
                  onChange={() => toggleFilter(selectedCategories, setSelectedCategories, cat)}
                />
                <span className={cn(
                  "text-[11px] uppercase tracking-[0.15em] transition-colors",
                  selectedCategories.includes(cat) ? "text-secondary font-bold" : "text-secondary/60 group-hover:text-secondary"
                )}>{cat}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Note Architecture - 3D Recessed/Elevated Tags */}
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <h4 className="text-[11px] uppercase tracking-[0.4em] font-bold text-primary drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)]">Architecture</h4>
            {selectedFamilies.length > 0 && (
              <button 
                onClick={() => setSelectedFamilies([])}
                className="text-[9px] uppercase tracking-widest text-primary/60 hover:text-primary transition-colors font-bold"
              >
                Reset
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {noteCategories.map(cat => (
              <button
                key={cat}
                onClick={() => toggleFilter(selectedFamilies, setSelectedFamilies, cat)}
                className={cn(
                  "px-4 py-2 text-[9px] uppercase tracking-[0.2em] transition-all duration-300 border rounded-lg font-bold",
                  selectedFamilies.includes(cat) 
                    ? "bg-secondary border-secondary text-white shadow-[0_4px_8px_rgba(0,0,0,0.2),inset_0_1px_1px_rgba(255,255,255,0.2)] scale-[1.02]" 
                    : "bg-white/30 border-white/20 text-secondary/60 hover:border-primary/20 hover:text-secondary shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)]"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Botanical Extracts */}
        <div className="space-y-4">
          <h4 className="text-[11px] uppercase tracking-[0.4em] font-bold text-primary drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)]">Botanicals</h4>
          <ScrollArea className="h-[180px] -mr-4 pr-4">
            <div className="grid grid-cols-1 gap-2.5">
              {ingredientsList.map(ing => (
                <button
                  key={ing}
                  onClick={() => toggleFilter(selectedIngredients, setSelectedIngredients, ing)}
                  className={cn(
                    "text-left text-[10px] tracking-widest uppercase py-1.5 transition-colors border-b border-transparent",
                    selectedIngredients.includes(ing) ? "text-primary font-bold border-primary/20" : "text-secondary/50 hover:text-secondary"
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
          className="w-full h-12 rounded-full border-primary/20 text-[10px] uppercase tracking-[0.3em] font-bold text-primary hover:bg-primary/5 shadow-[0_2px_10px_rgba(0,0,0,0.05)]"
          onClick={() => {
            setSelectedFamilies([]);
            setSelectedIngredients([]);
            setSelectedCategories([]);
            setSearchTerm("");
          }}
        >
          <X className="w-3.5 h-3.5 mr-2" />
          Clear Archives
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
              <Button variant="outline" className="md:hidden border-primary/20 text-primary rounded-full h-14 px-8 uppercase tracking-[0.3em] text-[10px] bg-white/50 backdrop-blur-md shadow-lg">
                <Filter className="w-4 h-4 mr-2" />
                Refine Selection
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-background/95 backdrop-blur-2xl w-full sm:max-w-md border-r-primary/10 p-0 overflow-hidden">
              <div className="h-full overflow-y-auto p-8">
                <SheetHeader className="mb-12">
                  <SheetTitle className="font-headline text-4xl">Laboratory Filters</SheetTitle>
                </SheetHeader>
                <FilterSidebar />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-12">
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
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-24 justify-items-center">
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
