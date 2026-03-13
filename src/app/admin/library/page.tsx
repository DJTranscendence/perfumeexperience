
'use client';

import { useState, useRef } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { uploadOptimizedImage } from '@/firebase/storage/upload-optimized';
import { Loader2, Upload, Trash2, Image as ImageIcon } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';

export default function ImageLibrary() {
  const db = useFirestore();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const imagesQuery = useMemoFirebase(() => collection(db, 'images'), [db]);
  const { data: images, isLoading } = useCollection(imagesQuery);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const fileName = `${Date.now()}-${file.name}`;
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

      toast({ title: 'Upload Successful', description: 'Image added to the library.' });
    } catch (error: any) {
      console.error('Upload error:', error);
      toast({ 
        variant: 'destructive', 
        title: 'Upload Failed', 
        description: error.message || 'Could not upload image. Please check your storage permissions.' 
      });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleDelete = (id: string) => {
    deleteDocumentNonBlocking(doc(db, 'images', id));
    toast({ title: 'Deleted', description: 'Image removed from library.' });
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <Header />
      <main className="container mx-auto px-4 pt-32">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-headline mb-2">Asset Library</h1>
            <p className="text-muted-foreground uppercase tracking-widest text-xs">Manage your olfactory imagery</p>
          </div>
          <Button 
            disabled={isUploading} 
            onClick={() => fileInputRef.current?.click()}
            className="rounded-none bg-primary hover:bg-primary/90"
          >
            {isUploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
            Upload Image
          </Button>
          <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleUpload} />
        </div>

        {isLoading ? (
          <div className="flex justify-center py-24"><Loader2 className="w-12 h-12 animate-spin text-primary" /></div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {images?.map((img) => (
              <Card key={img.id} className="group relative aspect-square overflow-hidden rounded-none border-primary/10 bg-muted">
                <Image src={img.url} alt={img.name} fill className="object-cover transition-transform group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <Button 
                    variant="destructive" 
                    size="icon" 
                    className="h-8 w-8 rounded-none"
                    onClick={() => handleDelete(img.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
            {(!images || images.length === 0) && (
              <div className="col-span-full py-24 text-center border-2 border-dashed border-primary/20 bg-primary/5">
                <ImageIcon className="w-12 h-12 text-primary/30 mx-auto mb-4" />
                <p className="text-muted-foreground italic font-headline text-lg">Your library is empty. Start by uploading an image.</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
