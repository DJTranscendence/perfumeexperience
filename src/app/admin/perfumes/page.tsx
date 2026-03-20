
'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, doc, deleteDoc } from 'firebase/firestore';
import { updateDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Loader2, Search, Trash2, Edit3, Image as ImageIcon, Sparkles, Filter } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function CatalogueCorrection() {
  const db = useFirestore();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);

  const perfumesQuery = useMemoFirebase(() => collection(db, 'perfumes'), [db]);
  const { data: perfumes, isLoading } = useCollection(perfumesQuery);

  const imagesQuery = useMemoFirebase(() => collection(db, 'images'), [db]);
  const { data: libraryImages } = useCollection(imagesQuery);

  const filteredPerfumes = (perfumes || []).filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleUpdate = (id: string, field: string, value: any) => {
    updateDocumentNonBlocking(doc(db, 'perfumes', id), { [field]: value });
  };

  const handleUpdateImage = (imageUrl: string) => {
    if (editingId) {
      handleUpdate(editingId, 'mainImageUrl', imageUrl);
      setIsLibraryOpen(false);
      toast({ title: 'Image Updated', description: 'The fragrance visual has been updated.' });
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to remove this fragrance from the catalog?")) {
      deleteDocumentNonBlocking(doc(db, 'perfumes', id));
      toast({ title: 'Perfume Removed', description: 'The item has been deleted from Firestore.' });
    }
  };

  return (
    <div className="min-h-screen bg-background pb-32">
      <Header />
      <main className="container mx-auto px-4 pt-32 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-headline mb-2">Catalogue Correction</h1>
            <p className="text-muted-foreground uppercase tracking-[0.3em] text-[10px] font-bold">Audit and resolve data discrepancies</p>
          </div>

          <div className="relative w-full md:w-96">
            <Input 
              placeholder="Search fragrances..." 
              className="rounded-none border-primary/20 bg-white/50 h-12 pl-12"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/40 w-5 h-5" />
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-32"><Loader2 className="w-12 h-12 animate-spin text-primary opacity-30" /></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPerfumes.map((perfume) => (
              <Card key={perfume.id} className="rounded-none border-primary/10 bg-white/50 backdrop-blur-sm group overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                <CardContent className="p-0">
                  <div className="relative aspect-[4/5] bg-muted overflow-hidden">
                    <Image 
                      src={perfume.mainImageUrl || perfume.imageUrl || "https://picsum.photos/seed/placeholder/600/800"} 
                      alt={perfume.name} 
                      fill 
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                      <Dialog open={editingId === perfume.id} onOpenChange={(open) => !open && setEditingId(null)}>
                        <DialogTrigger asChild>
                          <Button 
                            className="bg-white text-secondary rounded-none uppercase text-[10px] tracking-widest font-bold px-6"
                            onClick={() => setEditingId(perfume.id)}
                          >
                            <Edit3 className="mr-2 h-3.5 w-3.5" />
                            Edit Essence
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-none border-none p-0">
                          <div className="bg-background p-8 md:p-12">
                            <DialogHeader className="mb-8">
                              <DialogTitle className="text-3xl font-headline">Correction: {perfume.name}</DialogTitle>
                            </DialogHeader>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                              {/* Left Column: Visuals */}
                              <div className="space-y-6">
                                <div className="relative aspect-[3/4] bg-muted border border-primary/10 overflow-hidden">
                                  <Image 
                                    src={perfume.mainImageUrl || perfume.imageUrl} 
                                    alt={perfume.name} 
                                    fill 
                                    sizes="400px" 
                                    className="object-cover" 
                                  />
                                </div>
                                <Button 
                                  variant="outline" 
                                  className="w-full rounded-none uppercase text-[10px] tracking-widest font-bold h-12"
                                  onClick={() => setIsLibraryOpen(true)}
                                >
                                  <ImageIcon className="mr-2 h-4 w-4" />
                                  Change Visual Asset
                                </Button>
                              </div>

                              {/* Right Column: Fields */}
                              <div className="space-y-6">
                                <div className="space-y-2">
                                  <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-primary">Fragrance Name</label>
                                  <Input 
                                    defaultValue={perfume.name} 
                                    className="rounded-none border-primary/20"
                                    onBlur={(e) => handleUpdate(perfume.id, 'name', e.target.value)}
                                  />
                                </div>
                                <div className="space-y-2">
                                  <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-primary">Price Tag</label>
                                  <Input 
                                    defaultValue={perfume.price || "₹450.00"} 
                                    className="rounded-none border-primary/20"
                                    onBlur={(e) => handleUpdate(perfume.id, 'price', e.target.value)}
                                  />
                                </div>
                                <div className="space-y-2">
                                  <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-primary">Laboratory Description</label>
                                  <Textarea 
                                    defaultValue={perfume.description} 
                                    className="rounded-none border-primary/20 min-h-[120px] italic"
                                    onBlur={(e) => handleUpdate(perfume.id, 'description', e.target.value)}
                                  />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-primary">Warmth %</label>
                                    <Input 
                                      type="number"
                                      defaultValue={perfume.warmth || 50} 
                                      className="rounded-none border-primary/20"
                                      onBlur={(e) => handleUpdate(perfume.id, 'warmth', parseInt(e.target.value))}
                                    />
                                  </div>
                                  <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-primary">Freshness %</label>
                                    <Input 
                                      type="number"
                                      defaultValue={perfume.freshness || 50} 
                                      className="rounded-none border-primary/20"
                                      onBlur={(e) => handleUpdate(perfume.id, 'freshness', parseInt(e.target.value))}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                      
                      <Button 
                        variant="destructive" 
                        size="icon" 
                        className="rounded-none h-11 w-11 shadow-lg"
                        onClick={() => handleDelete(perfume.id)}
                      >
                        <Trash2 className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="p-6 text-center">
                    <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-primary mb-2 block">
                      {perfume.category || "Essence"}
                    </span>
                    <h3 className="text-xl font-headline mb-1">{perfume.name}</h3>
                    <p className="text-xs italic text-muted-foreground line-clamp-1">{perfume.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Floating Asset Library Modal */}
        <Dialog open={isLibraryOpen} onOpenChange={setIsLibraryOpen}>
          <DialogContent className="max-w-5xl max-h-[80vh] overflow-y-auto bg-background rounded-none">
            <DialogHeader>
              <DialogTitle className="font-headline text-3xl mb-4">Select Fragrance Asset</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-4 py-8">
              {libraryImages?.map((img) => (
                <div 
                  key={img.id} 
                  className="relative aspect-square cursor-pointer hover:ring-2 ring-primary transition-all overflow-hidden border border-primary/5"
                  onClick={() => handleUpdateImage(img.url)}
                >
                  <Image src={img.url} alt={img.name} fill sizes="200px" className="object-cover" />
                </div>
              ))}
              {(!libraryImages || libraryImages.length === 0) && (
                <div className="col-span-full py-16 text-center text-muted-foreground italic border-2 border-dashed border-primary/10">
                  <ImageIcon className="w-12 h-12 mx-auto mb-4 opacity-20" />
                  No images found. Please upload assets to the Library first.
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>

        {filteredPerfumes.length === 0 && !isLoading && (
          <div className="py-32 text-center border-2 border-dashed border-primary/10 bg-primary/5">
            <Sparkles className="w-12 h-12 text-primary/20 mx-auto mb-4" />
            <p className="text-muted-foreground italic font-headline text-2xl">No fragrances match your search in the current catalog.</p>
          </div>
        )}
      </main>
    </div>
  );
}
