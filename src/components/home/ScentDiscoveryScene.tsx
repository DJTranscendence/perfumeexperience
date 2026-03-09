
'use client';

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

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

    // Create textures with text
    const createTextTexture = (text: string) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      canvas.width = 1024;
      canvas.height = 512;

      // Luxury Background
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Border
      ctx.strokeStyle = 'rgba(209, 140, 38, 0.2)';
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, canvas.width - 10, canvas.height - 10);

      // Text Style
      ctx.fillStyle = '#2b2c2d';
      ctx.font = 'bold 50px "League Spartan", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.letterSpacing = '10px';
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
        opacity: 0.85,
        side: THREE.DoubleSide,
      });

      const tile = new THREE.Mesh(geometry, material);
      
      // Initial Position
      tile.position.x = (i - tileCount / 2) * spacing;
      tile.position.z = -Math.abs(tile.position.x) * 0.7;
      tile.rotation.y = tile.position.x * -0.0015;

      scene.add(tile);
      tiles.push(tile);
    });

    // --- Animation Loop ---
    const animate = () => {
      requestRef.current = requestAnimationFrame(animate);

      tiles.forEach((tile) => {
        tile.position.x -= speed;

        // Perspective Curvature
        tile.position.z = -Math.abs(tile.position.x) * 0.7;
        tile.rotation.y = tile.position.x * -0.0015;

        // Infinite Reset
        const limit = (spacing * tileCount) / 2;
        if (tile.position.x < -limit) {
          tile.position.x += spacing * tileCount;
        }

        // Fade based on distance
        const distanceFactor = Math.abs(tile.position.x) / limit;
        (tile.material as THREE.MeshBasicMaterial).opacity = 0.85 * (1 - distanceFactor * 0.6);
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
      }
      tiles.forEach(t => {
        t.geometry.dispose();
        (t.material as THREE.Material).dispose();
      });
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 z-10 w-full h-full" />;
}
