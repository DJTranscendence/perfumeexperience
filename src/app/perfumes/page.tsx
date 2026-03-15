
"use client";

import { Header } from "@/components/layout/Header";
import { noteCategories, categoryList } from "@/data/perfumes";
import { PerfumeCard } from "@/components/perfumes/PerfumeCard";
import { useState, useMemo, useEffect, Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, X, Loader2, Check, ChevronUp } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import Image from "next/image";

function DiscoveryContent() {
  const db = useFirestore();
  const searchParams = useSearchParams();
  const perfumesQuery = useMemoFirebase(() => collection(db, 'perfumes'), [db]);
  const { data: rawPerfumes, isLoading } = useCollection(perfumesQuery);

  const tilesQuery = useMemoFirebase(() => collection(db, 'carouselTiles'), [db]);
  const { data: tiles } = useCollection(tilesQuery);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFamilies, setSelectedFamilies] = useState<string[]>([]);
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
      
      const matchesCategory = selectedCategories.length === 0 || 
                              selectedCategories.includes(perfume.category);

      return matchesSearch && matchesFamily && matchesCategory;
    });
  }, [searchTerm, selectedFamilies, selectedCategories, rawPerfumes]);

  const toggleFilter = (list: string[], setList: (val: string[]) => void, item: string) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  // Improved active note detection from both filters and search term
  const activeNoteName = useMemo(() => {
    if (selectedFamilies.length > 0) return selectedFamilies[0];
    if (searchTerm) {
      const found = noteCategories.find(c => searchTerm.toLowerCase().includes(c.toLowerCase()));
      if (found) return found;
    }
    return "The Essence Collection";
  }, [selectedFamilies, searchTerm]);

  const activeTile = useMemo(() => {
    if (!tiles) return null;
    return tiles.find(t => t.label.toLowerCase().includes(activeNoteName.toLowerCase()));
  }, [activeNoteName, tiles]);

  const FilterPanel = ({ horizontal = false }: { horizontal?: boolean }) => (
    <div className={cn(
      "bg-white/30 backdrop-blur-2xl border border-white/40 shadow-2xl shadow-primary/5",
      horizontal 
        ? "w-full py-4 px-8 rounded-2xl flex flex-col md:flex-row items-center gap-8" 
        : "p-8 rounded-[2.5rem] space-y-10"
    )}>
      <div className={cn("relative group", horizontal ? "w-full md:w-72" : "space-y-4 w-full")}>
        {!horizontal && <h4 className="text-[11px] uppercase tracking-[0.4em] font-bold text-primary drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.5)]">Olfactory Search</h4>}
        <div className="relative">
          <Input 
            placeholder="Search essences..." 
            className={cn(
              "rounded-full border-primary/10 focus-visible:ring-primary/20 bg-white/40 backdrop-blur-sm transition-all duration-300 group-hover:bg-white/60 shadow-[inset_0_2px_4px_rgba(0,0,0,0.08)]",
              horizontal ? "h-10 text-[11px] pl-10 pr-10" : "h-14 text-xs pl-12 pr-12"
            )}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className={cn("absolute left-4 top-1/2 -translate-y-1/2 text-primary/60", horizontal ? "w-3.5 h-3.5" : "w-5 h-5")} />
          {searchTerm && (
            <button onClick={() => setSearchTerm("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-primary/40 hover:text-primary transition-colors">
              <X className={cn(horizontal ? "w-3 h-3" : "w-4 h-4")} />
            </button>
          )}
        </div>
      </div>

      <div className={cn("flex flex-col gap-8", horizontal ? "flex-1 md:flex-row md:items-center overflow-hidden" : "w-full")}>
        <div className={cn("flex items-center gap-6", horizontal ? "border-l border-primary/10 pl-8 shrink-0" : "flex-col items-start space-y-4")}>
          {!horizontal && <h4 className="text-[11px] uppercase tracking-[0.4em] font-bold text-primary drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.5)]">Collection</h4>}
          <div className="flex flex-wrap gap-4">
            {categoryList.map(cat => (
              <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                <div className={cn(
                  "rounded-full border border-primary/20 flex items-center justify-center transition-all duration-300",
                  horizontal ? "w-5 h-5" : "w-6 h-6",
                  selectedCategories.includes(cat) ? "bg-primary border-primary shadow-lg scale-110" : "bg-white/20 group-hover:border-primary/40 shadow-inner"
                )}>
                  {selectedCategories.includes(cat) && <Check className={cn("text-white", horizontal ? "w-2.5 h-2.5" : "w-3.5 h-3.5")} />}
                </div>
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={selectedCategories.includes(cat)}
                  onChange={() => toggleFilter(selectedCategories, setSelectedCategories, cat)}
                />
                <span className={cn(
                  "uppercase tracking-[0.15em] transition-colors whitespace-nowrap font-bold drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)]",
                  horizontal ? "text-[10px]" : "text-[12px]",
                  selectedCategories.includes(cat) ? "text-secondary" : "text-secondary/60 group-hover:text-secondary"
                )}>{cat}</span>
              </label>
            ))}
          </div>
        </div>

        <div className={cn("flex items-center gap-6", horizontal ? "border-l border-primary/10 pl-8 overflow-hidden" : "flex-col items-start space-y-4")}>
          {!horizontal && <h4 className="text-[11px] uppercase tracking-[0.4em] font-bold text-primary drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.5)]">Architecture</h4>}
          <div className={cn("flex items-center gap-2", horizontal ? "overflow-x-auto no-scrollbar pb-1" : "flex-wrap")}>
            {noteCategories.map(cat => (
              <button
                key={cat}
                onClick={() => toggleFilter(selectedFamilies, setSelectedFamilies, cat)}
                className={cn(
                  "px-4 py-2 uppercase tracking-[0.2em] transition-all duration-300 border rounded-md font-bold whitespace-nowrap",
                  horizontal ? "text-[9px]" : "text-[10px]",
                  selectedFamilies.includes(cat) 
                    ? "bg-secondary border-secondary text-white shadow-xl scale-[1.05]" 
                    : "bg-white/30 border-white/20 text-secondary/60 hover:border-primary/30 hover:text-secondary shadow-[inset_0_1px_2px_rgba(0,0,0,0.05)]"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {(selectedFamilies.length > 0 || selectedCategories.length > 0 || searchTerm) && (
        <div className={cn(horizontal ? "pl-6 border-l border-primary/10" : "pt-6 w-full flex justify-center")}>
          <Button 
            variant="ghost" 
            size="sm"
            className="h-10 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold text-primary/80 hover:text-primary hover:bg-primary/5 px-6 shadow-sm"
            onClick={() => {
              setSelectedFamilies([]);
              setSelectedCategories([]);
              setSearchTerm("");
            }}
          >
            <X className="w-4 h-4 mr-2" />
            Reset laboratory
          </Button>
        </div>
      )}
    </div>
  );

  return (
    <main className="container mx-auto px-4 py-32">
      {/* Framed Discovery Header - ARCHITECTURAL FRAME */}
      <div className="mb-12 bg-white/30 backdrop-blur-2xl border border-white/40 shadow-2xl rounded-[3rem] p-12 md:p-16 animate-in fade-in slide-in-from-top-4 duration-1000">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-10 text-left w-full justify-start">
            {/* Banner/Carousel Graphic for Selected Note */}
            {activeTile && (
              <div className="relative w-32 h-32 md:w-56 md:h-56 rounded-3xl overflow-hidden border border-primary/10 shadow-2xl shrink-0 animate-in zoom-in-95 duration-700">
                <Image 
                  src={activeTile.url} 
                  alt={activeTile.label} 
                  fill 
                  className="object-cover"
                  priority
                />
              </div>
            )}
            
            <div className="flex flex-col items-start text-left">
              <h1 className={cn(
                "font-headline tracking-tight text-secondary transition-all duration-500 leading-tight text-left",
                activeNoteName !== "The Essence Collection"
                  ? "text-5xl md:text-8xl lowercase" 
                  : "text-6xl md:text-9xl opacity-90"
              )}>
                {activeNoteName}
              </h1>
            </div>
          </div>
          
          <div className="flex flex-col md:items-end gap-6 shrink-0 text-left md:text-right w-full md:w-auto">
            <p className="text-3xl md:text-4xl font-headline italic text-primary drop-shadow-[0_2.5px_4px_rgba(0,0,0,0.5)] whitespace-nowrap">
              {isLoading ? "Consulting..." : `${filteredPerfumes.length} Unique Fragrances Found`}
            </p>
            
            <Button 
              onClick={() => setShowFilters(!showFilters)}
              variant="outline" 
              className="border-primary/20 text-primary rounded-full h-16 px-12 uppercase tracking-[0.3em] text-[11px] bg-white/50 backdrop-blur-md shadow-xl transition-all hover:bg-primary hover:text-white group font-bold"
            >
              {showFilters ? <ChevronUp className="w-5 h-5 mr-2" /> : <Filter className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />}
              {showFilters ? "Close Filters" : "Refine Selection"}
            </Button>
          </div>
        </div>
      </div>

      {showFilters && (
        <div className="hidden md:block mb-16 animate-in fade-in slide-in-from-top-4 duration-500 ease-out fill-mode-both">
          <FilterPanel horizontal />
        </div>
      )}

      {/* Mobile Trigger */}
      <div className="md:hidden flex justify-end mb-10">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="border-primary/20 text-primary rounded-full h-14 px-10 uppercase tracking-[0.3em] text-[11px] bg-white/50 backdrop-blur-md shadow-xl">
              <Filter className="w-5 h-5 mr-2" />
              Laboratory Refinement
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="bg-background/95 backdrop-blur-2xl w-full sm:max-w-md border-r-primary/10 p-0 overflow-hidden">
            <div className="h-full overflow-y-auto p-10">
              <SheetHeader className="mb-14">
                <SheetTitle className="font-headline text-5xl">Laboratory Filters</SheetTitle>
              </SheetHeader>
              <FilterPanel />
            </div>
          </SheetContent>
        </Sheet>
      </div>
      
      <div className="flex flex-col gap-16">
        <div className="flex-1">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-56 gap-8">
              <Loader2 className="w-16 h-16 animate-spin text-primary opacity-30" />
              <p className="text-[11px] uppercase tracking-[0.5em] text-primary font-bold drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.5)]">Opening the Archives...</p>
            </div>
          ) : filteredPerfumes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-28 justify-items-center">
              {filteredPerfumes.map(perfume => (
                <PerfumeCard key={perfume.id} perfume={perfume} />
              ))}
            </div>
          ) : (
            <div className="py-56 text-center border border-dashed border-primary/20 bg-white/20 backdrop-blur-sm rounded-[4rem] animate-in zoom-in-95 duration-700">
              <p className="text-4xl italic text-muted-foreground mb-12 font-headline">No unique essences match your parameters.</p>
              <Button 
                variant="outline" 
                className="text-primary border-primary rounded-full uppercase tracking-[0.3em] text-[11px] px-14 h-16 hover:bg-primary hover:text-white transition-all shadow-xl"
                onClick={() => {
                  setSelectedFamilies([]);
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
