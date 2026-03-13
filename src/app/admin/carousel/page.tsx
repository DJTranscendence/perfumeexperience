
'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, doc, writeBatch } from 'firebase/firestore';
import { updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Loader2, Plus, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

const DEFAULT_NOTES = [
  {
    label: "100% Natural",
    description: "Pure, botanical essences crafted without synthetic compromise for a truly organic sensory experience.",
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2F100%25%20Natural.png?alt=media&token=3f92bafb-c684-4f3d-b1df-34537c4d514c",
    order: 0
  },
  {
    label: "Citrus & Fresh",
    description: "Zesty, vibrant notes that capture the essence of Mediterranean sunlight and morning dew.",
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FCitrus%20%26%20Fresh.png?alt=media&token=22127941-ea73-4669-aa21-63f5067918e4",
    order: 1
  },
  {
    label: "Floral",
    description: "Elegant blooms that evoke the romantic mystery of a garden at twilight, unfolding layer by layer.",
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FFloral.png?alt=media&token=baa5f1cd-ecef-48b1-a725-ed886b6a92fc",
    order: 2
  },
  {
    label: "Fresh & Herbal",
    description: "Aromatic herbs and crisp mountain air designed for clarity, rejuvenation, and natural focus.",
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FFresh%20%26%20Herbal.png?alt=media&token=feea45c5-dd26-4f9c-8a1d-2dd302593363",
    order: 3
  },
  {
    label: "Fruity",
    description: "Succulent, sun-ripened fruits that add a playful, modern sparkle to your individual fragrance DNA.",
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FFruity.png?alt=media&token=7575f2e9-14bc-4e00-aaaa-35ed159f7ba6",
    order: 4
  }
];

export default function CarouselEditor() {
  const db = useFirestore();
  const { toast } = useToast();
  const [selectedTileId, setSelectedTileId] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState(false);

  const tilesQuery = useMemoFirebase(() => collection(db, 'carouselTiles'), [db]);
  const { data: tiles, isLoading: tilesLoading } = useCollection(tilesQuery);
  
  const imagesQuery = useMemoFirebase(() => collection(db, 'images'), [db]);
  const { data: libraryImages } = useCollection(imagesQuery);

  const handleUpdate = (id: string, field: string, value: any) => {
    updateDocumentNonBlocking(doc(db, 'carouselTiles', id), { [field]: value });
  };

  const handleSelectImage = (imageUrl: string) => {
    if (selectedTileId) {
      updateDocumentNonBlocking(doc(db, 'carouselTiles', selectedTileId), { url: imageUrl });
      setSelectedTileId(null);
      toast({ title: 'Image Updated', description: 'Carousel tile updated successfully.' });
    }
  };

  const handleSeedDefaults = async () => {
    setIsInitializing(true);
    try {
      const batch = writeBatch(db);
      DEFAULT_NOTES.forEach((note) => {
        const newRef = doc(collection(db, 'carouselTiles'));
        batch.set(newRef, {
          id: newRef.id,
          ...note
        });
      });
      await batch.commit();
      toast({ title: 'Initialized', description: 'Default tiles have been added to your collection.' });
    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Error', description: error.message });
    } finally {
      setIsInitializing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <Header />
      <main className="container mx-auto px-4 pt-32 max-w-5xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-headline mb-2">Discovery Carousel Editor</h1>
          <p className="text-muted-foreground uppercase tracking-widest text-xs">Customize the 3D home screen tiles</p>
        </div>

        {tilesLoading ? (
          <div className="flex justify-center py-24"><Loader2 className="w-12 h-12 animate-spin text-primary" /></div>
        ) : (
          <div className="space-y-8">
            {(!tiles || tiles.length === 0) ? (
              <div className="py-24 text-center border-2 border-dashed border-primary/20 bg-primary/5">
                <Sparkles className="w-12 h-12 text-primary/30 mx-auto mb-4" />
                <h3 className="font-headline text-2xl mb-4">No Tiles Found</h3>
                <p className="text-muted-foreground mb-8 max-w-md mx-auto italic">
                  Your Firestore collection is empty. You can initialize the carousel with the signature Maroma scent profiles to get started.
                </p>
                <Button 
                  onClick={handleSeedDefaults} 
                  disabled={isInitializing}
                  className="rounded-none bg-primary hover:bg-primary/90 text-white uppercase tracking-widest text-xs px-8 h-12"
                >
                  {isInitializing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Plus className="mr-2 h-4 w-4" />}
                  Initialize with Defaults
                </Button>
              </div>
            ) : (
              tiles?.sort((a, b) => a.order - b.order).map((tile) => (
                <Card key={tile.id} className="rounded-none border-primary/10 overflow-hidden bg-white/50 backdrop-blur-sm">
                  <CardContent className="p-6 flex flex-col md:flex-row gap-8">
                    <div className="w-full md:w-1/3">
                      <div className="relative aspect-[3/4] bg-muted mb-4 border border-primary/5">
                        <Image src={tile.url} alt={tile.label} fill className="object-cover" />
                      </div>
                      <Dialog open={selectedTileId === tile.id} onOpenChange={(open) => !open && setSelectedTileId(null)}>
                        <DialogTrigger asChild>
                          <Button variant="outline" className="w-full rounded-none uppercase text-[10px] tracking-widest" onClick={() => setSelectedTileId(tile.id)}>
                            Change Image
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-background rounded-none">
                          <DialogHeader>
                            <DialogTitle className="font-headline text-2xl">Select from Library</DialogTitle>
                          </DialogHeader>
                          <div className="grid grid-cols-3 md:grid-cols-4 gap-4 py-4">
                            {libraryImages?.map((img) => (
                              <div 
                                key={img.id} 
                                className="relative aspect-square cursor-pointer hover:ring-2 ring-primary transition-all overflow-hidden"
                                onClick={() => handleSelectImage(img.url)}
                              >
                                <Image src={img.url} alt={img.name} fill className="object-cover" />
                              </div>
                            ))}
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                    
                    <div className="flex-1 space-y-4">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-primary">Tile Label</label>
                        <Input 
                          defaultValue={tile.label} 
                          className="rounded-none border-primary/20"
                          onBlur={(e) => handleUpdate(tile.id, 'label', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-primary">Scent Description</label>
                        <Textarea 
                          defaultValue={tile.description} 
                          className="rounded-none border-primary/20 min-h-[120px] italic"
                          onBlur={(e) => handleUpdate(tile.id, 'description', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-primary">Display Order</label>
                        <Input 
                          type="number"
                          defaultValue={tile.order} 
                          className="rounded-none border-primary/20 w-24"
                          onBlur={(e) => handleUpdate(tile.id, 'order', parseInt(e.target.value))}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}
