
'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Loader2 } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

export default function CarouselEditor() {
  const db = useFirestore();
  const { toast } = useToast();
  const [selectedTileId, setSelectedTileId] = useState<string | null>(null);

  const tilesQuery = useMemoFirebase(() => collection(db, 'carouselTiles'), [db]);
  const { data: tiles, isLoading: tilesLoading } = useCollection(tilesQuery);
  
  const imagesQuery = useMemoFirebase(() => collection(db, 'images'), [db]);
  const { data: libraryImages } = useCollection(imagesQuery);

  const handleUpdate = (id: string, field: string, value: string) => {
    updateDocumentNonBlocking(doc(db, 'carouselTiles', id), { [field]: value });
  };

  const handleSelectImage = (imageUrl: string) => {
    if (selectedTileId) {
      updateDocumentNonBlocking(doc(db, 'carouselTiles', selectedTileId), { url: imageUrl });
      setSelectedTileId(null);
      toast({ title: 'Image Updated', description: 'Carousel tile updated successfully.' });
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
            {tiles?.sort((a, b) => a.order - b.order).map((tile) => (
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
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
