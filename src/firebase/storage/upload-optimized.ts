
'use client';

import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { getApp } from 'firebase/app';

/**
 * Optimizes an image using Canvas and uploads it to Firebase Storage.
 */
export async function uploadOptimizedImage(file: File, path: string): Promise<string> {
  const optimizedBlob = await optimizeImage(file);
  
  // Explicitly use the project's storage bucket to ensure the SDK connects correctly.
  const storage = getStorage(getApp(), "studio-7371164780-d8b87.firebasestorage.app");
  const storageRef = ref(storage, path);
  
  await uploadBytes(storageRef, optimizedBlob, {
    contentType: 'image/webp',
  });
  
  return getDownloadURL(storageRef);
}

/**
 * Resizes and compresses an image client-side.
 */
async function optimizeImage(file: File): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = URL.createObjectURL(file);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const MAX_WIDTH = 1200;
      const MAX_HEIGHT = 1200;
      let width = img.width;
      let height = img.height;

      if (width > height) {
        if (width > MAX_WIDTH) {
          height *= MAX_WIDTH / width;
          width = MAX_WIDTH;
        }
      } else {
        if (height > MAX_HEIGHT) {
          width *= MAX_HEIGHT / height;
          height = MAX_HEIGHT;
        }
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return reject(new Error('Canvas context failed'));
      
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Blob generation failed'));
      }, 'image/webp', 0.8);
    };
    img.onerror = () => reject(new Error('Image failed to load for optimization'));
  });
}
