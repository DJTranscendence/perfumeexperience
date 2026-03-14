"use client";

import { Header } from "@/components/layout/Header";
import { perfumes, noteCategories, moods, seasons, occasions } from "@/data/perfumes";
import { PerfumeCard } from "@/components/perfumes/PerfumeCard";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Search, Filter, X } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export default function PerfumeDiscovery() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFamilies, setSelectedFamilies] = useState<string[]>([]);
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);

  const filteredPerfumes = perfumes.filter(perfume => {
    const matchesSearch = perfume.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          perfume.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFamily = selectedFamilies.length === 0 || 
                          selectedFamilies.some(f => perfume.noteFamilies.includes(f));
    
    const matchesMood = selectedMoods.length === 0 || 
                        selectedMoods.some(m => perfume.mood.includes(m));

    return matchesSearch && matchesFamily && matchesMood;
  });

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
            className="pl-10 rounded-none border-primary/20 focus-visible:ring-primary"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        </div>
      </div>

      <Accordion type="multiple" defaultValue={["families", "moods"]}>
        <AccordionItem value="families" className="border-primary/20">
          <AccordionTrigger className="text-xs uppercase tracking-[0.2em] font-bold hover:no-underline">Note Families</AccordionTrigger>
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
                  <label htmlFor={`family-${cat}`} className="text-sm cursor-pointer">{cat}</label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="moods" className="border-primary/20">
          <AccordionTrigger className="text-xs uppercase tracking-[0.2em] font-bold hover:no-underline">Desired Mood</AccordionTrigger>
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
                  <label htmlFor={`mood-${mood}`} className="text-sm cursor-pointer">{mood}</label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {(selectedFamilies.length > 0 || selectedMoods.length > 0 || searchTerm) && (
        <Button 
          variant="ghost" 
          className="text-xs uppercase tracking-widest text-secondary p-0 h-auto hover:bg-transparent"
          onClick={() => {
            setSelectedFamilies([]);
            setSelectedMoods([]);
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
    <div className="min-h-screen bg-transparent">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-4">
          <div>
            <span className="text-sm uppercase tracking-[0.3em] text-secondary mb-2 block">Olfactory Journey</span>
            <h1 className="text-5xl md:text-6xl font-headline">The Collection</h1>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-sm text-muted-foreground uppercase tracking-widest">{filteredPerfumes.length} Fragrances found</p>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="md:hidden border-primary text-primary">
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="bg-background">
                <SheetHeader className="mb-8">
                  <SheetTitle className="font-headline text-2xl">Refine Search</SheetTitle>
                </SheetHeader>
                <FilterSidebar />
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <div className="flex gap-16">
          <aside className="hidden md:block w-64 shrink-0">
            <FilterSidebar />
          </aside>
          
          <div className="flex-1">
            {filteredPerfumes.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
                {filteredPerfumes.map(perfume => (
                  <PerfumeCard key={perfume.id} perfume={perfume} />
                ))}
              </div>
            ) : (
              <div className="py-24 text-center">
                <p className="text-xl italic text-muted-foreground mb-4 font-headline">No fragrances match your current selection.</p>
                <Button 
                  variant="link" 
                  className="text-primary uppercase tracking-widest text-xs"
                  onClick={() => {
                    setSelectedFamilies([]);
                    setSelectedMoods([]);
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
    </div>
  );
}
