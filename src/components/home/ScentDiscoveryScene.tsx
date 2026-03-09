'use client';

import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { useRouter } from 'next/navigation';

const SCENT_NOTES = [
  "100% Natural",
  "Citrus & Fresh",
  "Floral",
  "Fresh & Herbal",
  "Fruity",
  "Spicy & Resinous",
  "Sweet",
  "Sweet & Warm",
  "Warm",
  "Woody & Earthy",
];

export function ScentDiscoveryScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(null);
  const mouse = useRef(new THREE.Vector2());
  const raycaster = useRef(new THREE.Raycaster());
  const router = useRouter();

  useEffect(() => {
    if (!containerRef.current) return;

    // --- Scene Setup ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xf9f5ed, 500, 2000);

    const camera = new THREE.PerspectiveCamera(
      50,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      5000
    );
    camera.position.z = 900;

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
    const spacing = 450;
    const speed = 0.8;

    // Create textures with high-contrast text
    const createTextTexture = (text: string) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      canvas.width = 1024;
      canvas.height = 512;

      // Luxury Glass Effect
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Sophisticated Border
      ctx.strokeStyle = 'rgba(209, 140, 38, 0.4)';
      ctx.lineWidth = 12;
      ctx.strokeRect(6, 6, canvas.width - 12, canvas.height - 12);

      // Typography
      ctx.fillStyle = '#1a1a1a';
      ctx.font = 'bold 54px "League Spartan", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.letterSpacing = '12px';
      ctx.fillText(text.toUpperCase(), canvas.width / 2, canvas.height / 2);

      const texture = new THREE.CanvasTexture(canvas);
      texture.anisotropy = 16;
      return texture;
    };

    const geometry = new THREE.PlaneGeometry(380, 220);

    SCENT_NOTES.forEach((note, i) => {
      const texture = createTextTexture(note);
      const material = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
      });

      const tile = new THREE.Mesh(geometry, material);
      tile.userData = { note };
      
      // Initial Mathematical Distribution
      tile.position.x = (i - tileCount / 2) * spacing;
      tile.position.z = -Math.abs(tile.position.x) * 0.7;
      tile.rotation.y = tile.position.x * -0.0015;

      scene.add(tile);
      tiles.push(tile);
    });

    // --- Interactivity Logic ---
    const handleMouseMove = (event: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouse.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handleClick = () => {
      raycaster.current.setFromCamera(mouse.current, camera);
      const intersects = raycaster.current.intersectObjects(tiles);
      if (intersects.length > 0) {
        const clickedTile = intersects[0].object as THREE.Mesh;
        // Interaction: Navigate to discovery with the selected family
        router.push(`/perfumes?search=${clickedTile.userData.note}`);
      }
    };

    containerRef.current.addEventListener('mousemove', handleMouseMove);
    containerRef.current.addEventListener('click', handleClick);

    // --- Animation Loop ---
    const animate = () => {
      requestRef.current = requestAnimationFrame(animate);

      // Raycast for hover state
      raycaster.current.setFromCamera(mouse.current, camera);
      const intersects = raycaster.current.intersectObjects(tiles);
      
      containerRef.current!.style.cursor = intersects.length > 0 ? 'pointer' : 'default';

      tiles.forEach((tile) => {
        tile.position.x -= speed;

        // Perspective Curvature Math
        tile.position.z = -Math.abs(tile.position.x) * 0.7;
        tile.rotation.y = tile.position.x * -0.0015;

        // Seamless Infinite Loop Reset
        const limit = (spacing * tileCount) / 2;
        if (tile.position.x < -limit) {
          tile.position.x += spacing * tileCount;
        }

        // Depth Fading & Hover Highlighting
        const isHovered = intersects.length > 0 && intersects[0].object === tile;
        const distanceFactor = Math.abs(tile.position.x) / limit;
        const targetOpacity = isHovered ? 1.0 : 0.9 * (1 - distanceFactor * 0.7);
        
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
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
        containerRef.current.removeEventListener('mousemove', handleMouseMove);
        containerRef.current.removeEventListener('click', handleClick);
      }
      tiles.forEach(t => {
        t.geometry.dispose();
        (t.material as THREE.Material).dispose();
      });
    };
  }, [router]);

  return <div ref={containerRef} className="absolute inset-0 z-10 w-full h-full" />;
}
