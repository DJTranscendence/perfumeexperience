
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";

interface ScentPanelProps {
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
}

export function ScentPanel({ topNotes, heartNotes, baseNotes }: ScentPanelProps) {
  return (
    <Card className="border-none shadow-none bg-white/50 backdrop-blur-sm p-8">
      <CardContent className="p-0">
        <h3 className="text-2xl font-headline mb-8 text-center text-primary">Scent Architecture</h3>
        <Tabs defaultValue="top" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-muted mb-8 rounded-none h-14">
            <TabsTrigger value="top" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-none uppercase tracking-widest text-xs">Top Notes</TabsTrigger>
            <TabsTrigger value="heart" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-none uppercase tracking-widest text-xs">Heart Notes</TabsTrigger>
            <TabsTrigger value="base" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-none uppercase tracking-widest text-xs">Base Notes</TabsTrigger>
          </TabsList>
          
          <TabsContent value="top" className="animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h4 className="font-headline text-xl mb-4 italic">The First Impression</h4>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  The initial sparkle that greets the senses. These notes are light, volatile, and evolve within the first 15 minutes.
                </p>
                <div className="flex flex-wrap gap-2">
                  {topNotes.map(note => (
                    <span key={note} className="px-4 py-2 bg-primary/5 text-primary text-sm font-medium border border-primary/20">
                      {note}
                    </span>
                  ))}
                </div>
              </div>
              <div className="relative aspect-square bg-muted">
                <Image 
                  src="https://picsum.photos/seed/citrus-top/600/600" 
                  alt="Top Notes Visual" 
                  fill 
                  className="object-cover" 
                  data-ai-hint="citrus ingredients"
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="heart" className="animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1 relative aspect-square bg-muted">
                <Image 
                  src="https://picsum.photos/seed/flower-heart/600/600" 
                  alt="Heart Notes Visual" 
                  fill 
                  className="object-cover"
                  data-ai-hint="floral ingredients"
                />
              </div>
              <div className="order-1 md:order-2">
                <h4 className="font-headline text-xl mb-4 italic">The Soul of the Fragrance</h4>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  These notes emerge as the top notes dissipate. They define the core character and provide body to the blend.
                </p>
                <div className="flex flex-wrap gap-2">
                  {heartNotes.map(note => (
                    <span key={note} className="px-4 py-2 bg-secondary/5 text-secondary text-sm font-medium border border-secondary/20">
                      {note}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="base" className="animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h4 className="font-headline text-xl mb-4 italic">The Lasting Memory</h4>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  The heavy, complex notes that linger on the skin for hours. They provide depth, warmth, and anchor the entire composition.
                </p>
                <div className="flex flex-wrap gap-2">
                  {baseNotes.map(note => (
                    <span key={note} className="px-4 py-2 bg-black/5 text-black text-sm font-medium border border-black/20">
                      {note}
                    </span>
                  ))}
                </div>
              </div>
              <div className="relative aspect-square bg-muted">
                <Image 
                  src="https://picsum.photos/seed/wood-base/600/600" 
                  alt="Base Notes Visual" 
                  fill 
                  className="object-cover"
                  data-ai-hint="woody ingredients"
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
