
'use client';

import { useState, useRef } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { setDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { uploadOptimizedImage } from '@/firebase/storage/upload-optimized';
import { Loader2, Upload, Trash2, Image as ImageIcon, CheckSquare, Square, X } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

export default function ImageLibrary() {
  const db = useFirestore();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const imagesQuery = useMemoFirebase(() => collection(db, 'images'), [db]);
  const { data: images, isLoading } = useCollection(imagesQuery);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    const fileArray = Array.from(files);
    let successCount = 0;
    let failCount = 0;

    // Use a loop to handle multiple uploads sequentially to Firebase Storage
    for (const file of fileArray) {
      try {
        const fileName = `${Date.now()}-${file.name.replace(/\s+/g, '_')}`;
        const url = await uploadOptimizedImage(file, `library/${fileName}`);
        
        const newImageRef = doc(collection(db, 'images'));
        setDocumentNonBlocking(newImageRef, {
          id: newImageRef.id,
          url,
          name: file.name,
          size: file.size,
          type: 'image/webp',
          uploadedAt: new Date().toISOString(),
        }, { merge: true });
        
        successCount++;
      } catch (error: any) {
        console.error('Upload error for file:', file.name, error);
        failCount++;
      }
    }

    if (successCount > 0) {
      toast({ 
        title: 'Upload Successful', 
        description: `Successfully added ${successCount} sensory assets to the library.` 
      });
    }

    if (failCount > 0) {
      toast({ 
        variant: 'destructive', 
        title: 'Upload Warning', 
        description: `Failed to upload ${failCount} files. Please check connection and try again.` 
      });
    }

    setIsUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDelete = (id: string) => {
    deleteDocumentNonBlocking(doc(db, 'images', id));
    setSelectedIds(prev => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    toast({ title: 'Deleted', description: 'Asset removed from library.' });
  };

  const handleBulkDelete = () => {
    if (selectedIds.size === 0) return;
    
    selectedIds.forEach(id => {
      deleteDocumentNonBlocking(doc(db, 'images', id));
    });
    
    toast({ 
      title: 'Bulk Action Complete', 
      description: `Successfully removed ${selectedIds.size} assets from the collection.` 
    });
    setSelectedIds(new Set());
  };

  const toggleSelection = (id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleSelectAll = () => {
    if (!images) return;
    if (selectedIds.size === images.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(images.map(img => img.id)));
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <Header />
      <main className="container mx-auto px-4 pt-32">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-headline mb-2">Sensory Asset Library</h1>
            <p className="text-muted-foreground uppercase tracking-widest text-xs">Centralized repository for fragrance visuals</p>
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
            {images && images.length > 0 && (
              <Button 
                variant="outline" 
                onClick={handleSelectAll}
                className="rounded-none border-primary/20 text-xs uppercase tracking-widest h-12"
              >
                {selectedIds.size === images.length ? <X className="mr-2 h-4 w-4" /> : <CheckSquare className="mr-2 h-4 w-4" />}
                {selectedIds.size === images.length ? 'Deselect All' : 'Select All'}
              </Button>
            )}
            <Button 
              disabled={isUploading} 
              onClick={() => fileInputRef.current?.click()}
              className="rounded-none bg-primary hover:bg-primary/90 flex-1 md:flex-none h-12 px-8 uppercase tracking-widest text-xs"
            >
              {isUploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
              Upload Multiple Assets
            </Button>
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleUpload} multiple />
          </div>
        </div>

        {selectedIds.size > 0 && (
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-8 duration-300">
            <Card className="flex items-center gap-6 px-6 py-4 rounded-none border-primary bg-secondary text-white shadow-2xl">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                {selectedIds.size} Assets Selected
              </span>
              <div className="flex gap-2">
                <Button 
                  variant="destructive" 
                  size="sm" 
                  onClick={handleBulkDelete}
                  className="rounded-none uppercase text-[9px] tracking-[0.2em] h-9 font-bold"
                >
                  <Trash2 className="mr-2 h-3.5 w-3.5" />
                  Delete Selected
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setSelectedIds(new Set())}
                  className="rounded-none uppercase text-[9px] tracking-[0.2em] h-9 font-bold hover:bg-white/10 text-white"
                >
                  Cancel
                </Button>
              </div>
            </Card>
          </div>
        )}

        {isLoading ? (
          <div className="flex justify-center py-24"><Loader2 className="w-12 h-12 animate-spin text-primary" /></div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {images?.sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt)).map((img) => (
              <div key={img.id} className="group relative">
                <Card 
                  className={`relative aspect-square overflow-hidden rounded-none border transition-all duration-300 ${
                    selectedIds.has(img.id) 
                      ? 'border-primary ring-2 ring-primary ring-offset-2' 
                      : 'border-primary/10 bg-muted hover:border-primary/30'
                  }`}
                >
                  <Image src={img.url} alt={img.name} fill sizes="(max-width: 768px) 50vw, 16vw" className="object-cover transition-transform group-hover:scale-105" />
                  
                  <div className={`absolute inset-0 transition-opacity flex flex-col items-center justify-center gap-4 ${
                    selectedIds.has(img.id) ? 'bg-primary/20 opacity-100' : 'bg-black/40 opacity-0 group-hover:opacity-100'
                  }`}>
                    <Button 
                      variant="destructive" 
                      size="icon" 
                      className="h-10 w-10 rounded-none shadow-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(img.id);
                      }}
                    >
                      <Trash2 className="h-5 w-5" />
                    </Button>
                  </div>

                  <div 
                    className="absolute inset-0 cursor-pointer" 
                    onClick={() => toggleSelection(img.id)}
                  />

                  <div className={`absolute top-3 left-3 z-20 pointer-events-none transition-opacity ${
                    selectedIds.has(img.id) ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}>
                    <div className={`p-1 ${selectedIds.has(img.id) ? 'bg-primary text-white' : 'bg-white/80 text-secondary'}`}>
                      {selectedIds.has(img.id) ? <CheckSquare className="h-4 w-4" /> : <Square className="h-4 w-4" />}
                    </div>
                  </div>
                </Card>
                <p className="mt-2 text-[10px] uppercase tracking-widest text-muted-foreground truncate px-1 font-bold">
                  {img.name}
                </p>
              </div>
            ))}
            {(!images || images.length === 0) && (
              <div className="col-span-full py-24 text-center border-2 border-dashed border-primary/20 bg-primary/5">
                <ImageIcon className="w-12 h-12 text-primary/30 mx-auto mb-4" />
                <p className="text-muted-foreground italic font-headline text-lg">Your sensory library is empty. Start by uploading fragrance assets.</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
