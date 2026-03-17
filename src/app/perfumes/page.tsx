
"use client";

import { Header } from "@/components/layout/Header";
import { noteCategories } from "@/data/perfumes";
import { PerfumeCard } from "@/components/perfumes/PerfumeCard";
import { useState, useMemo, useEffect, Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, X, Loader2, ChevronDown, Filter } from "lucide-react";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import Image from "next/image";

const DEFAULT_NOTES_FALLBACK = [
  {
    label: "the essence collection",
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Background%201.png?alt=media&token=1ba6123b-7162-416a-a8ce-8ef751762dc4"
  },
  {
    label: "100% Natural",
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2F100%25%20Natural.png?alt=media&token=3f92bafb-c684-4f3d-b1df-34537c4d514c"
  },
  {
    label: "Citrus & Fresh",
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FCitrus%20%26%20Fresh.png?alt=media&token=22127941-ea73-4669-aa21-63f5067918e4"
  },
  {
    label: "Floral",
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FFloral.png?alt=media&token=baa5f1cd-ecef-48b1-a725-ed886b6a92fc"
  },
  {
    label: "Fresh & Herbal",
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FFresh%20%26%20Herbal.png?alt=media&token=feea45c5-dd26-4f9c-8a1d-2dd302593363"
  },
  {
    label: "Fruity",
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FFruity.png?alt=media&token=7575f2e9-14bc-4e00-aaaa-35ed159f7ba6"
  }
];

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

  const urlSearch = useMemo(() => searchParams.get('search'), [searchParams]);

  useEffect(() => {
    if (urlSearch) {
      setSearchTerm(urlSearch);
    }
  }, [urlSearch]);

  const resultsBeforeCategoryFilter = useMemo(() => {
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

      return matchesSearch && matchesFamily;
    });
  }, [searchTerm, selectedFamilies, rawPerfumes]);

  const availableCategories = useMemo(() => {
    const cats = new Set<string>();
    resultsBeforeCategoryFilter.forEach(p => {
      if (p.category) cats.add(p.category);
    });
    return Array.from(cats).sort();
  }, [resultsBeforeCategoryFilter]);

  const filteredPerfumes = useMemo(() => {
    return resultsBeforeCategoryFilter.filter(p => {
      return selectedCategories.length === 0 || selectedCategories.includes(p.category);
    });
  }, [resultsBeforeCategoryFilter, selectedCategories]);

  const activeNoteName = useMemo(() => {
    if (selectedFamilies.length > 0) return selectedFamilies[0];
    if (searchTerm) {
      const found = noteCategories.find(c => searchTerm.toLowerCase().includes(c.toLowerCase()));
      if (found) return found;
    }
    return "the essence collection";
  }, [selectedFamilies, searchTerm]);

  const activeTile = useMemo(() => {
    const remoteTile = tiles?.find(t => t.label.toLowerCase().includes(activeNoteName.toLowerCase()));
    if (remoteTile) return remoteTile;
    
    return DEFAULT_NOTES_FALLBACK.find(t => t.label.toLowerCase().includes(activeNoteName.toLowerCase()));
  }, [activeNoteName, tiles]);

  const toggleFilter = (list: string[], setList: (val: string[]) => void, item: string) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const FilterPanel = () => (
    <div className="relative bg-white/95 backdrop-blur-2xl border border-primary/10 shadow-2xl p-6 md:p-8 rounded-[2.5rem] mb-12 animate-in fade-in slide-in-from-top-4 duration-500 max-w-4xl mx-auto z-50">
      <Button 
        variant="ghost" 
        size="icon" 
        className="absolute right-6 top-6 h-6 w-6 text-primary/40 hover:text-primary rounded-full"
        onClick={() => setShowFilters(false)}
      >
        <X className="w-4 h-4" />
      </Button>

      <div className="space-y-8">
        <div className="space-y-4">
          <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary drop-shadow-sm">Olfactory Search</h4>
          <div className="relative">
            <Input 
              placeholder="Search essences..." 
              className="rounded-full border-primary/10 focus-visible:ring-primary/20 bg-white/40 h-14 pl-12 shadow-inner text-base"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-primary/60 w-5 h-5" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary drop-shadow-sm">Families</h4>
            <div className="flex flex-wrap gap-x-5 gap-y-3">
              {noteCategories.map(cat => (
                <button
                  key={cat}
                  onClick={() => toggleFilter(selectedFamilies, setSelectedFamilies, cat)}
                  className={cn(
                    "uppercase tracking-[0.3em] text-[9px] transition-colors font-bold",
                    selectedFamilies.includes(cat) 
                      ? "text-primary" 
                      : "text-secondary/40 hover:text-secondary/80"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const FilterBar = () => (
    <div className="flex flex-col md:flex-row items-center gap-2 px-8 py-2 bg-white/40 backdrop-blur-md border border-primary/10 rounded-full w-full max-w-6xl mx-auto mb-12 shadow-sm transition-all duration-500">
      <div 
        className="flex items-center gap-3 cursor-pointer hover:opacity-70 transition-opacity shrink-0 py-2 border-r border-primary/10 pr-8"
        onClick={() => setShowFilters(!showFilters)}
      >
        <Filter className="w-4 h-4 text-primary" />
        <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-secondary">Filters</span>
        <ChevronDown className={cn("w-4 h-4 text-primary transition-transform duration-300", showFilters && "rotate-180")} />
      </div>

      <div className="flex-1 overflow-x-auto no-scrollbar py-1">
        <div className="flex items-center gap-10 whitespace-nowrap px-8">
           <button
            onClick={() => setSelectedCategories([])}
            className={cn(
              "text-[9px] uppercase tracking-[0.3em] font-bold transition-all h-8 flex items-center border-b-2",
              selectedCategories.length === 0 ? "text-primary border-primary" : "text-secondary/40 border-transparent hover:text-secondary"
            )}
          >
            All Collections
          </button>
          {availableCategories.map(cat => (
            <button
              key={cat}
              onClick={() => toggleFilter(selectedCategories, setSelectedCategories, cat)}
              className={cn(
                "text-[9px] uppercase tracking-[0.3em] font-bold transition-all h-8 flex items-center border-b-2",
                selectedCategories.includes(cat) ? "text-primary border-primary" : "text-secondary/40 border-transparent hover:text-secondary"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="shrink-0 pl-8 border-l border-primary/10 py-2">
        <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary">
          {filteredPerfumes.length} {filteredPerfumes.length === 1 ? 'Essence' : 'Essences'}
        </span>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen pb-32">
      <div className="relative w-full h-[40vh] md:h-[60vh] overflow-hidden mb-20 animate-in fade-in duration-1000">
        {activeTile ? (
          <Image 
            src={activeTile.url} 
            alt={activeTile.label} 
            fill 
            sizes="100vw"
            className="object-cover"
            priority
          />
        ) : (
           <div className="absolute inset-0 bg-primary/5" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="bg-white/10 backdrop-blur-md px-12 py-8 rounded-[4rem] border border-white/20 shadow-2xl flex items-center justify-center min-w-[280px] md:min-w-[450px] overflow-hidden translate-y-[53px]">
            <h1 className={cn(
              "font-headline tracking-tight text-white drop-shadow-2xl lowercase text-center leading-[0.8] -translate-y-[38px]",
              activeNoteName !== "the essence collection" ? "text-6xl md:text-9xl" : "text-4xl md:text-7xl"
            )}>
              {activeNoteName}
            </h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-[1600px]">
        <FilterBar />
        {showFilters && <FilterPanel />}
        
        <div className="flex flex-col gap-16">
          <div className="flex-1">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-56">
                <Loader2 className="w-16 h-16 animate-spin text-primary opacity-30" />
              </div>
            ) : filteredPerfumes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-10 gap-y-28 justify-items-center">
                {filteredPerfumes.map(perfume => (
                  <PerfumeCard key={perfume.id} perfume={perfume} />
                ))}
              </div>
            ) : (
              <div className="py-56 text-center border border-dashed border-primary/20 bg-white/20 backdrop-blur-sm rounded-[4rem]">
                <p className="text-3xl italic text-muted-foreground mb-12 font-headline">No unique essences match your parameters.</p>
                <Button 
                  variant="outline" 
                  className="text-primary border-primary rounded-full uppercase tracking-[0.3em] text-[11px] px-14 h-16 hover:bg-primary hover:text-white"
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
