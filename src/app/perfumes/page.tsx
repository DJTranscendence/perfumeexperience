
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
import { Search, Filter, X, Loader2 } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import { useSearchParams } from "next/navigation";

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

  // STRICT DEDUPLICATION AND FILTERING
  const filteredPerfumes = useMemo(() => {
    if (!rawPerfumes) return [];

    // 1. Deduplicate by Name immediately to avoid any visual repeats
    const uniqueMap = new Map();
    rawPerfumes.forEach(p => {
      const normalizedName = (p.name || "").toLowerCase().trim();
      if (!uniqueMap.has(normalizedName)) {
        uniqueMap.set(normalizedName, p);
      }
    });
    const uniquePerfumes = Array.from(uniqueMap.values());

    // 2. Filter the unique set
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
    <div className="space-y-8">
      <div>
        <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-4 text-primary">Olfactory Search</h4>
        <div className="relative">
          <Input 
            placeholder="Search by essence..." 
            className="pl-10 rounded-full border-primary/20 focus-visible:ring-primary bg-white/50 h-12 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/40" />
        </div>
      </div>

      <Accordion type="multiple" defaultValue={["categories", "families"]}>
        <AccordionItem value="categories" className="border-primary/10">
          <AccordionTrigger className="text-[10px] uppercase tracking-[0.2em] font-bold hover:no-underline text-secondary py-6">Product Collection</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3 pt-2">
              {categoryList.map(cat => (
                <div key={cat} className="flex items-center space-x-3">
                  <Checkbox 
                    id={`cat-${cat}`} 
                    checked={selectedCategories.includes(cat)}
                    onCheckedChange={() => toggleFilter(selectedCategories, setSelectedCategories, cat)}
                    className="border-primary/30 data-[state=checked]:bg-primary"
                  />
                  <label htmlFor={`cat-${cat}`} className="text-sm cursor-pointer hover:text-primary transition-colors text-secondary/70">{cat}</label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="families" className="border-primary/10">
          <AccordionTrigger className="text-[10px] uppercase tracking-[0.2em] font-bold hover:no-underline text-secondary py-6">Note Architecture</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3 pt-2">
              {noteCategories.map(cat => (
                <div key={cat} className="flex items-center space-x-3">
                  <Checkbox 
                    id={`family-${cat}`} 
                    checked={selectedFamilies.includes(cat)}
                    onCheckedChange={() => toggleFilter(selectedFamilies, setSelectedFamilies, cat)}
                    className="border-primary/30 data-[state=checked]:bg-primary"
                  />
                  <label htmlFor={`family-${cat}`} className="text-sm cursor-pointer hover:text-primary transition-colors text-secondary/70">{cat}</label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="ingredients" className="border-primary/10">
          <AccordionTrigger className="text-[10px] uppercase tracking-[0.2em] font-bold hover:no-underline text-secondary py-6">Botanical Extracts</AccordionTrigger>
          <AccordionContent>
            <ScrollArea className="h-[300px] pr-4">
              <div className="space-y-3 pt-2">
                {ingredientsList.map(ing => (
                  <div key={ing} className="flex items-center space-x-3">
                    <Checkbox 
                      id={`ing-${ing}`} 
                      checked={selectedIngredients.includes(ing)}
                      onCheckedChange={() => toggleFilter(selectedIngredients, setSelectedIngredients, ing)}
                      className="border-primary/30 data-[state=checked]:bg-primary"
                    />
                    <label htmlFor={`ing-${ing}`} className="text-sm cursor-pointer hover:text-primary transition-colors text-secondary/70">{ing}</label>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {(selectedFamilies.length > 0 || selectedIngredients.length > 0 || selectedCategories.length > 0 || searchTerm) && (
        <Button 
          variant="ghost" 
          className="text-[10px] uppercase tracking-widest text-primary p-0 h-auto hover:bg-transparent hover:opacity-70"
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
        <aside className="hidden md:block w-80 shrink-0 animate-in fade-in slide-in-from-left-4 duration-1000">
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-24">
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
