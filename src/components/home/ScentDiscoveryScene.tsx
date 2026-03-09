'use client';

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useRouter } from 'next/navigation';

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

  const scrollOffset = useRef(0);
  const targetScrollOffset = useRef(0);
  const isDragging = useRef(false);
  const lastPointerX = useRef(0);
  const autoScrollSpeed = 0.0045; // 50% increase from 0.003

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf9f5ed);
    scene.fog = new THREE.Fog(0xf9f5ed, 600, 2500);

    const camera = new THREE.PerspectiveCamera(
      50,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      7000
    );
    camera.position.z = 1100;

    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    containerRef.current.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
    keyLight.position.set(1, 2, 3);
    scene.add(keyLight);

    const textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin('anonymous');

    const tileGroups: THREE.Group[] = [];
    const radius = 1000;
    const spacing = (Math.PI * 2) / SCENT_NOTES.length;
    const tileWidth = 300;
    const tileHeight = 900; // 3:1 Height Ratio

    const createRoundedRectShape = (width: number, height: number, radius: number) => {
      const shape = new THREE.Shape();
      const x = -width / 2;
      const y = -height / 2;
      shape.moveTo(x, y + radius);
      shape.lineTo(x, y + height - radius);
      shape.quadraticCurveTo(x, y + height, x + radius, y + height);
      shape.lineTo(x + width - radius, y + height);
      shape.quadraticCurveTo(x + width, y + height, x + width, y + height - radius);
      shape.lineTo(x + width, y + radius);
      shape.quadraticCurveTo(x + width, y, x + width - radius, y);
      shape.lineTo(x + radius, y);
      shape.quadraticCurveTo(x, y, x, y + radius);
      return shape;
    };

    const createTextTexture = (text: string) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;
      canvas.width = 1024;
      canvas.height = 1024;

      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.4)';
      ctx.shadowBlur = 15;
      ctx.fillStyle = '#111111';
      ctx.font = 'bold 54px "League Spartan", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.letterSpacing = '10px';
      ctx.fillText(text.toUpperCase(), canvas.width / 2, canvas.height / 2);
      ctx.restore();

      const texture = new THREE.CanvasTexture(canvas);
      texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      return texture;
    };

    const tileShape = createRoundedRectShape(tileWidth, tileHeight, 30);
    const bgGeometry = new THREE.ShapeGeometry(tileShape);

    SCENT_NOTES.forEach((note, i) => {
      const group = new THREE.Group();
      group.userData = { note: note.label, initialIndex: i };

      // 1. Olfactory Graphic Background
      const bgMaterial = new THREE.MeshStandardMaterial({
        map: textureLoader.load(note.url),
        transparent: true,
        roughness: 0.8,
        metalness: 0.1,
        side: THREE.DoubleSide,
      });
      const bgMesh = new THREE.Mesh(bgGeometry, bgMaterial);
      group.add(bgMesh);

      // 2. Horizontal Label (Layered Forward to prevent flickering)
      const textTexture = createTextTexture(note.label);
      const textMaterial = new THREE.MeshBasicMaterial({
        map: textTexture,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false, 
      });
      const textGeometry = new THREE.PlaneGeometry(tileWidth, tileWidth);
      const textMesh = new THREE.Mesh(textGeometry, textMaterial);
      textMesh.position.z = 15; // Z-Offset to prevent flickering
      group.add(textMesh);

      scene.add(group);
      tileGroups.push(group);
    });

    const handlePointerDown = (event: PointerEvent) => {
      isDragging.current = true;
      lastPointerX.current = event.clientX;
      if (containerRef.current) containerRef.current.style.cursor = 'grabbing';
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouse.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging.current) {
        const deltaX = event.clientX - lastPointerX.current;
        targetScrollOffset.current += deltaX * 0.005;
        lastPointerX.current = event.clientX;
      }
    };

    const handlePointerUp = () => {
      isDragging.current = false;
      if (containerRef.current) containerRef.current.style.cursor = 'default';
    };

    const handleWheel = (event: WheelEvent) => {
      targetScrollOffset.current -= event.deltaY * 0.001;
    };

    const handleClick = () => {
      if (isDragging.current) return;
      raycaster.current.setFromCamera(mouse.current, camera);
      const intersects = raycaster.current.intersectObjects(scene.children, true);
      if (intersects.length > 0) {
        let obj = intersects[0].object;
        while (obj.parent && !(obj instanceof THREE.Group)) {
          obj = obj.parent;
        }
        if (obj instanceof THREE.Group && obj.userData.note) {
          router.push(`/perfumes?search=${encodeURIComponent(obj.userData.note)}`);
        }
      }
    };

    containerRef.current.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    containerRef.current.addEventListener('wheel', handleWheel, { passive: true });
    containerRef.current.addEventListener('click', handleClick);

    const animate = () => {
      requestRef.current = requestAnimationFrame(animate);

      // Auto-drift (50% faster)
      if (!isDragging.current) {
        targetScrollOffset.current -= autoScrollSpeed; 
      }
      scrollOffset.current = THREE.MathUtils.lerp(scrollOffset.current, targetScrollOffset.current, 0.08);

      // Cinematic Parallax
      camera.position.x += (mouse.current.x * 100 - camera.position.x) * 0.02;
      camera.position.y += (mouse.current.y * 50 - camera.position.y) * 0.02;
      camera.lookAt(0, 0, 0);

      tileGroups.forEach((group) => {
        const i = group.userData.initialIndex;
        const angle = (i * spacing) + scrollOffset.current;
        
        group.position.x = Math.sin(angle) * radius;
        group.position.z = Math.cos(angle) * radius - radius;
        
        group.rotation.y = -angle;

        // Depth-based scaling and opacity
        const depth = Math.max(0, 1 - Math.abs(group.position.z) / 2000);
        group.scale.setScalar(0.7 + depth * 0.4);

        group.children.forEach(child => {
          const mesh = child as THREE.Mesh;
          if (mesh.material) {
            const mat = mesh.material as THREE.Material;
            mat.opacity = THREE.MathUtils.lerp(mat.opacity, depth, 0.1);
          }
        });
      });

      renderer.render(scene, camera);
    };

    animate();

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
      tileGroups.forEach(g => {
        g.children.forEach(c => {
          const mesh = c as THREE.Mesh;
          mesh.geometry.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach(m => m.dispose());
          } else {
            mesh.material.dispose();
          }
        });
      });
    };
  }, [router]);

  return <div ref={containerRef} className="absolute inset-0 z-10 w-full h-full touch-none" />;
}
