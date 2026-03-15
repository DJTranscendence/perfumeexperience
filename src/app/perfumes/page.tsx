"use client";

import { Header } from "@/components/layout/Header";
import { noteCategories, moods, ingredientsList, categoryList } from "@/data/perfumes";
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
  const { data: perfumes, isLoading } = useCollection(perfumesQuery);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFamilies, setSelectedFamilies] = useState<string[]>([]);
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  // Initialize search from URL parameters
  useEffect(() => {
    const urlSearch = searchParams.get('search');
    if (urlSearch) {
      setSearchTerm(urlSearch);
    }
  }, [searchParams]);

  const filteredPerfumes = useMemo(() => {
    if (!perfumes) return [];
    return perfumes.filter(perfume => {
      const searchStr = searchTerm.toLowerCase();
      const name = perfume.name || "";
      const desc = perfume.description || "";
      const top = perfume.topNotes || [];
      const heart = perfume.heartNotes || [];
      const base = perfume.baseNotes || [];
      const ing = perfume.ingredients || [];
      const families = perfume.noteFamilies || [];
      const pMoods = perfume.mood || [];
      const category = perfume.category || "";

      const allSearchable = [
        name, 
        desc, 
        category,
        ...top, ...heart, ...base, ...ing, ...families
      ].map(n => n?.toLowerCase() || "");
      
      const matchesSearch = !searchTerm || 
                            allSearchable.some(n => n.includes(searchStr));
      
      const matchesFamily = selectedFamilies.length === 0 || 
                            selectedFamilies.some(f => families.includes(f));
      
      const matchesMood = selectedMoods.length === 0 || 
                          selectedMoods.some(m => pMoods.includes(m));

      const matchesIngredient = selectedIngredients.length === 0 || 
                                selectedIngredients.some(i => 
                                  ing.some((note: string) => note.toLowerCase().includes(i.toLowerCase()))
                                );
      
      const matchesCategory = selectedCategories.length === 0 || 
                              selectedCategories.includes(category);

      return matchesSearch && matchesFamily && matchesMood && matchesIngredient && matchesCategory;
    });
  }, [searchTerm, selectedFamilies, selectedMoods, selectedIngredients, selectedCategories, perfumes]);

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
        <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-4 text-primary">Search</h4>
        <div className="relative">
          <Input 
            placeholder="Search fragrances..." 
            className="pl-10 rounded-none border-primary/20 focus-visible:ring-primary bg-white/50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        </div>
      </div>

      <Accordion type="multiple" defaultValue={["categories", "families", "moods", "ingredients"]}>
        <AccordionItem value="categories" className="border-primary/20">
          <AccordionTrigger className="text-xs uppercase tracking-[0.2em] font-bold hover:no-underline text-secondary">Collection</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3 pt-2">
              {categoryList.map(cat => (
                <div key={cat} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`cat-${cat}`} 
                    checked={selectedCategories.includes(cat)}
                    onCheckedChange={() => toggleFilter(selectedCategories, setSelectedCategories, cat)}
                    className="border-primary data-[state=checked]:bg-primary"
                  />
                  <label htmlFor={`cat-${cat}`} className="text-sm cursor-pointer hover:text-primary transition-colors text-secondary/80">{cat}</label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="families" className="border-primary/20">
          <AccordionTrigger className="text-xs uppercase tracking-[0.2em] font-bold hover:no-underline text-secondary">Note Families</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3 pt-2">
              {noteCategories.map(cat => (
                <div key={cat} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`family-${cat}`} 
                    checked={selectedFamilies.includes(cat)}
                    onCheckedChange={() => toggleFilter(selectedFamilies, setSelectedFamilies, cat)}
                    className="border-primary data-[state=checked]:bg-primary"
                  />
                  <label htmlFor={`family-${cat}`} className="text-sm cursor-pointer hover:text-primary transition-colors text-secondary/80">{cat}</label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="ingredients" className="border-primary/20">
          <AccordionTrigger className="text-xs uppercase tracking-[0.2em] font-bold hover:no-underline text-secondary">Select by Ingredient</AccordionTrigger>
          <AccordionContent>
            <ScrollArea className="h-[250px] pr-4">
              <div className="space-y-3 pt-2">
                {ingredientsList.map(ing => (
                  <div key={ing} className="flex items-center space-x-2">
                    <Checkbox 
                      id={`ing-${ing}`} 
                      checked={selectedIngredients.includes(ing)}
                      onCheckedChange={() => toggleFilter(selectedIngredients, setSelectedIngredients, ing)}
                      className="border-primary data-[state=checked]:bg-primary"
                    />
                    <label htmlFor={`ing-${ing}`} className="text-sm cursor-pointer hover:text-primary transition-colors text-secondary/80">{ing}</label>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="moods" className="border-primary/20">
          <AccordionTrigger className="text-xs uppercase tracking-[0.2em] font-bold hover:no-underline text-secondary">Desired Mood</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3 pt-2">
              {moods.map(mood => (
                <div key={mood} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`mood-${mood}`} 
                    checked={selectedMoods.includes(mood)}
                    onCheckedChange={() => toggleFilter(selectedMoods, setSelectedMoods, mood)}
                    className="border-primary data-[state=checked]:bg-primary"
                  />
                  <label htmlFor={`mood-${mood}`} className="text-sm cursor-pointer hover:text-primary transition-colors text-secondary/80">{mood}</label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {(selectedFamilies.length > 0 || selectedMoods.length > 0 || selectedIngredients.length > 0 || selectedCategories.length > 0 || searchTerm) && (
        <Button 
          variant="ghost" 
          className="text-xs uppercase tracking-widest text-secondary p-0 h-auto hover:bg-transparent hover:text-primary"
          onClick={() => {
            setSelectedFamilies([]);
            setSelectedMoods([]);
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
      <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-4 animate-in fade-in slide-in-from-top-4 duration-700">
        <div>
          <span className="text-sm uppercase tracking-[0.3em] text-secondary/60 mb-2 block font-bold">Olfactory Journey</span>
          <h1 className="text-5xl md:text-7xl font-headline tracking-tight">The Collection</h1>
        </div>
        <div className="flex items-center gap-4">
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
            {isLoading ? "Loading Collection..." : `${filteredPerfumes.length} ${filteredPerfumes.length === 1 ? 'Product' : 'Products'} found`}
          </p>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="md:hidden border-primary text-primary rounded-none h-12 px-6 uppercase tracking-widest text-[10px]">
                <Filter className="w-4 h-4 mr-2" />
                Filter Experience
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-background w-full sm:max-w-md border-r-primary/20">
              <SheetHeader className="mb-8">
                <SheetTitle className="font-headline text-3xl">Refine Selection</SheetTitle>
              </SheetHeader>
              <FilterSidebar />
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-16">
        <aside className="hidden md:block w-72 shrink-0 animate-in fade-in slide-in-from-left-4 duration-1000">
          <FilterSidebar />
        </aside>
        
        <div className="flex-1">
          {isLoading ? (
            <div className="flex justify-center py-32">
              <Loader2 className="w-12 h-12 animate-spin text-primary opacity-50" />
            </div>
          ) : filteredPerfumes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
              {filteredPerfumes.map(perfume => (
                <PerfumeCard key={perfume.id} perfume={perfume} />
              ))}
            </div>
          ) : (
            <div className="py-32 text-center border border-dashed border-primary/20 bg-white/30 backdrop-blur-sm animate-in zoom-in-95 duration-500">
              <p className="text-2xl italic text-muted-foreground mb-8 font-headline">No products match your current sensory selection.</p>
              <Button 
                variant="outline" 
                className="text-primary border-primary rounded-none uppercase tracking-widest text-[10px] px-10 h-14 hover:bg-primary hover:text-white"
                onClick={() => {
                  setSelectedFamilies([]);
                  setSelectedMoods([]);
                  setSelectedIngredients([]);
                  setSelectedCategories([]);
                  setSearchTerm("");
                }}
              >
                Reset all filters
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
