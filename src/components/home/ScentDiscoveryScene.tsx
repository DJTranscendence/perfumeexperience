'use client';

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useRouter } from 'next/navigation';

// Exact mapping using full URLs with tokens to ensure visibility
const SCENT_NOTES = [
  { 
    label: "100% Natural", 
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2F100%25%20Natural.png?alt=media&token=3f92bafb-c684-4f3d-b1df-34537c4d514c" 
  },
  { 
    label: "Citrus & Fresh", 
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FCitrus%20%26%20Fresh.png?alt=media&token=22127941-ea73-4669-aa21-63f5067918e4" 
  },
  { 
    label: "Floral", 
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FFloral.png?alt=media&token=baa5f1cd-ecef-48b1-a725-ed886b6a92fc" 
  },
  { 
    label: "Fresh & Herbal", 
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FFresh%20%26%20Herbal.png?alt=media&token=feea45c5-dd26-4f9c-8a1d-2dd302593363" 
  },
  { 
    label: "Fruity", 
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FFruity.png?alt=media&token=7575f2e9-14bc-4e00-aaaa-35ed159f7ba6" 
  },
  { 
    label: "Resinous", 
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FResinous.png?alt=media&token=fe89046d-e26c-4c28-84e2-28ebb7c9b4ac" 
  },
  { 
    label: "Sweet & Warm", 
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FSweet%20%26%20Warm.png?alt=media&token=66372385-fb2b-49d2-a701-8cb1f0aa1a63" 
  },
  { 
    label: "Sweet", 
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FSweet.png?alt=media&token=1a0039bd-06d8-45b8-8bfa-acbfd52889b6" 
  },
  { 
    label: "Warm", 
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FWarm.png?alt=media&token=4c10fc6f-7e31-416c-8f30-782beb9ef182" 
  },
  { 
    label: "Woody & Earthy", 
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FWody%20%26%20Earthy.png?alt=media&token=ac374cf6-69b8-4018-9cce-ae5d49358803" 
  },
];

export function ScentDiscoveryScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(null);
  const mouse = useRef(new THREE.Vector2());
  const raycaster = useRef(new THREE.Raycaster());
  const router = useRouter();

  // Scroll and Interaction State
  const scrollOffset = useRef(0);
  const targetScrollOffset = useRef(0);
  const isDragging = useRef(false);
  const lastPointerX = useRef(0);
  const autoScrollSpeed = useRef(0.6); // 50% increase from original

  useEffect(() => {
    if (!containerRef.current) return;

    // --- Scene Setup ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xf9f5ed, 500, 2500);

    const camera = new THREE.PerspectiveCamera(
      50,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      5000
    );
    camera.position.z = 1100;

    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // --- Tiles Construction ---
    const tiles: THREE.Mesh[] = [];
    const tileCount = SCENT_NOTES.length;
    const spacing = 500; 
    const totalWidth = spacing * tileCount;

    const createTextTexture = (text: string, imageUrl: string) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      // 3:1 Aspect Ratio Canvas (Height: 1536, Width: 512)
      canvas.width = 512;
      canvas.height = 1536;

      const texture = new THREE.CanvasTexture(canvas);
      
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = imageUrl;
      
      const render = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 1. Draw Background Graphic
        if (img.complete && img.naturalWidth !== 0) {
           ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        } else {
           // Subtle Fallback Panel
           ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
           ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        
        // 2. Semi-transparent sensory overlay for text legibility
        ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // 3. Horizontal Typography - Centered
        ctx.save();
        ctx.fillStyle = '#111111';
        ctx.font = 'bold 42px "League Spartan", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.letterSpacing = '8px';
        
        // Draw at center of the 3:1 tile
        ctx.fillText(text.toUpperCase(), canvas.width / 2, canvas.height / 2);
        ctx.restore();
        
        texture.needsUpdate = true;
      };

      img.onload = render;
      // Also call render immediately for fallback state
      render();

      texture.anisotropy = 16;
      return texture;
    };

    // architectural 3:1 ratio geometry (Width 300 x Height 900)
    const geometry = new THREE.PlaneGeometry(300, 900);

    SCENT_NOTES.forEach((note, i) => {
      const texture = createTextTexture(note.label, note.url);
      const material = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: 0.95,
        side: THREE.DoubleSide,
      });

      const tile = new THREE.Mesh(geometry, material);
      tile.userData = { note: note.label, initialIndex: i };
      scene.add(tile);
      tiles.push(tile);
    });

    // --- Interaction Handlers ---
    const handlePointerDown = (event: PointerEvent) => {
      isDragging.current = true;
      lastPointerX.current = event.clientX;
      if (containerRef.current) containerRef.current.style.cursor = 'grabbing';
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = containerRef.current!.getBoundingClientRect();
      mouse.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging.current) {
        const deltaX = event.clientX - lastPointerX.current;
        targetScrollOffset.current += deltaX * 2.5;
        lastPointerX.current = event.clientX;
      }
    };

    const handlePointerUp = () => {
      isDragging.current = false;
      if (containerRef.current) containerRef.current.style.cursor = 'default';
    };

    const handleWheel = (event: WheelEvent) => {
      targetScrollOffset.current -= event.deltaY * 0.8;
    };

    const handleClick = () => {
      if (isDragging.current) return;
      
      raycaster.current.setFromCamera(mouse.current, camera);
      const intersects = raycaster.current.intersectObjects(tiles);
      if (intersects.length > 0) {
        const clickedTile = intersects[0].object as THREE.Mesh;
        router.push(`/perfumes?search=${clickedTile.userData.note}`);
      }
    };

    containerRef.current.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    containerRef.current.addEventListener('wheel', handleWheel, { passive: true });
    containerRef.current.addEventListener('click', handleClick);

    // --- Animation Loop ---
    const animate = () => {
      requestRef.current = requestAnimationFrame(animate);

      // 1. Smoothly Lerp Scroll Position
      if (!isDragging.current) {
        targetScrollOffset.current -= autoScrollSpeed.current; 
      }
      scrollOffset.current = THREE.MathUtils.lerp(scrollOffset.current, targetScrollOffset.current, 0.08);

      // 2. Raycast for Hover State
      raycaster.current.setFromCamera(mouse.current, camera);
      const intersects = raycaster.current.intersectObjects(tiles);
      
      if (!isDragging.current) {
        containerRef.current!.style.cursor = intersects.length > 0 ? 'pointer' : 'default';
      }

      // 3. Update Tile Positions with Infinite Loop Logic
      tiles.forEach((tile) => {
        const i = tile.userData.initialIndex;
        let x = (i * spacing + scrollOffset.current);
        
        const halfWidth = totalWidth / 2;
        x = ((x + halfWidth) % totalWidth);
        if (x < 0) x += totalWidth;
        x -= halfWidth;

        tile.position.x = x;

        // Perspective Curvature Logic
        const limit = totalWidth / 2;
        const normalizedX = x / limit;

        // Recede into distance based on X offset
        tile.position.z = -Math.abs(x) * 1.5; 
        
        // Slant rotation for circular effect
        tile.rotation.y = normalizedX * -0.7; 

        // Depth Fading & Hover Highlighting
        const isHovered = !isDragging.current && intersects.length > 0 && intersects[0].object === tile;
        const distanceFactor = Math.abs(normalizedX);
        
        const targetOpacity = isHovered ? 1.0 : 0.95 * (1 - distanceFactor * 0.75);
        
        (tile.material as THREE.MeshBasicMaterial).opacity = THREE.MathUtils.lerp(
          (tile.material as THREE.MeshBasicMaterial).opacity,
          targetOpacity,
          0.1
        );
      });

      renderer.render(scene, camera);
    };

    animate();

    // --- Resize Handler ---
    const handleResize = () => {
      if (!containerRef.current) return;
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
        containerRef.current.removeEventListener('pointerdown', handlePointerDown);
        containerRef.current.removeEventListener('wheel', handleWheel);
        containerRef.current.removeEventListener('click', handleClick);
      }
      tiles.forEach(t => {
        t.geometry.dispose();
        (t.material as THREE.Material).dispose();
      });
    };
  }, [router]);

  return <div ref={containerRef} className="absolute inset-0 z-10 w-full h-full touch-none" />;
}
