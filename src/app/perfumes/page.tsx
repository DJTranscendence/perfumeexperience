
"use client";

import { Header } from "@/components/layout/Header";
import { noteCategories, categoryList } from "@/data/perfumes";
import { PerfumeCard } from "@/components/perfumes/PerfumeCard";
import { useState, useMemo, useEffect, Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, X, Loader2, Check } from "lucide-react";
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
  const [showFilters, setShowFilters] = useState(false); // Collapsed on page load

  useEffect(() => {
    const urlSearch = searchParams.get('search');
    if (urlSearch) {
      setSearchTerm(urlSearch);
      setShowFilters(false); // Keep collapsed unless user explicitly interacts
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

  const activeNoteName = useMemo(() => {
    if (selectedFamilies.length > 0) return selectedFamilies[0];
    if (searchTerm) {
      const found = noteCategories.find(c => searchTerm.toLowerCase().includes(c.toLowerCase()));
      if (found) return found;
    }
    return "the essence collection";
  }, [selectedFamilies, searchTerm]);

  const activeTile = useMemo(() => {
    if (!tiles) return null;
    return tiles.find(t => t.label.toLowerCase().includes(activeNoteName.toLowerCase()));
  }, [activeNoteName, tiles]);

  const FilterPanel = () => (
    <div className="relative bg-white/95 backdrop-blur-2xl border border-primary/10 shadow-2xl p-6 md:p-8 rounded-[2.5rem] mb-12 animate-in fade-in slide-in-from-top-4 duration-500 max-w-4xl mx-auto">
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
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary drop-shadow-sm">Collection</h4>
            <div className="grid grid-cols-2 gap-4">
              {categoryList.map(cat => (
                <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                  <div className={cn(
                    "w-5 h-5 rounded-full border-2 border-primary/20 flex items-center justify-center transition-all",
                    selectedCategories.includes(cat) ? "bg-primary border-primary shadow-lg" : "bg-white/20"
                  )}>
                    {selectedCategories.includes(cat) && <Check className="text-white w-3 h-3" />}
                  </div>
                  <input 
                    type="checkbox" 
                    className="hidden" 
                    checked={selectedCategories.includes(cat)}
                    onChange={() => toggleFilter(selectedCategories, setSelectedCategories, cat)}
                  />
                  <span className={cn(
                    "uppercase tracking-[0.2em] text-[9px] font-bold transition-colors",
                    selectedCategories.includes(cat) ? "text-secondary" : "text-secondary/60"
                  )}>{cat}</span>
                </label>
              ))}
            </div>
          </div>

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

  return (
    <main className="container mx-auto px-4 py-32">
      <div className="mb-20 animate-in fade-in slide-in-from-top-4 duration-1000">
        <div className="flex flex-col items-center justify-center text-center gap-10 max-w-4xl mx-auto">
          {activeTile && (
            <div className="relative w-40 h-40 md:w-56 md:h-56 rounded-3xl overflow-hidden shadow-2xl transition-all duration-700">
              <Image 
                src={activeTile.url} 
                alt={activeTile.label} 
                fill 
                className="object-cover"
                priority
              />
            </div>
          )}
          
          <div className="space-y-4">
            <h1 className={cn(
              "font-headline tracking-tight text-secondary transition-all duration-700 lowercase",
              activeNoteName !== "the essence collection" ? "text-5xl md:text-8xl" : "text-3xl md:text-6xl"
            )}>
              {activeNoteName}
            </h1>
            
            <div className="flex justify-center">
              <Button 
                onClick={() => setShowFilters(!showFilters)}
                variant="ghost" 
                size="icon"
                className={cn(
                  "text-primary hover:text-primary/70 rounded-full h-8 w-8 transition-all",
                  showFilters && "bg-primary/10"
                )}
              >
                {showFilters ? <X className="w-4 h-4" /> : <Filter className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {showFilters && <FilterPanel />}
      
      <div className="flex flex-col gap-16">
        <div className="flex-1">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-56 gap-8">
              <Loader2 className="w-16 h-16 animate-spin text-primary opacity-30" />
            </div>
          ) : filteredPerfumes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-28 justify-items-center">
              {filteredPerfumes.map(perfume => (
                <PerfumeCard key={perfume.id} perfume={perfume} />
              ))}
            </div>
          ) : (
            <div className="py-56 text-center border border-dashed border-primary/20 bg-white/20 backdrop-blur-sm rounded-[4rem]">
              <p className="text-4xl italic text-muted-foreground mb-12 font-headline">No unique essences match your parameters.</p>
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
