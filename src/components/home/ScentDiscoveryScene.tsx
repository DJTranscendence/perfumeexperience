"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useRouter } from "next/navigation";

const NOTES = [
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
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FWoody%20%26%20Earthy.png?alt=media&token=84b79ecf-108b-4d97-9745-9b7e5bcee0ef" 
  },
];

export function ScentDiscoveryScene() {
  const container = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!container.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf9f5ed);
    scene.fog = new THREE.Fog(0xf9f5ed, 400, 2000);

    const camera = new THREE.PerspectiveCamera(
      50,
      container.current.clientWidth / container.current.clientHeight,
      0.1,
      5000
    );

    camera.position.z = 900;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.current.clientWidth, container.current.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    container.current.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.0));

    const light = new THREE.DirectionalLight(0xffffff, 1.5);
    light.position.set(2, 5, 10);
    scene.add(light);

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");

    const tiles: THREE.Group[] = [];

    const radius = 950;
    const spacing = 0.55;
    const tileW = 350;
    const tileH = 700;

    // Create Architectural Rounded Geometry (2:1 Ratio)
    const shape = new THREE.Shape();
    const r = 60; // Softer rounded corners
    const x = -tileW / 2;
    const y = -tileH / 2;

    shape.moveTo(x, y + r);
    shape.lineTo(x, y + tileH - r);
    shape.quadraticCurveTo(x, y + tileH, x + r, y + tileH);
    shape.lineTo(x + tileW - r, y + tileH);
    shape.quadraticCurveTo(x + tileW, y + tileH, x + tileW, y + tileH - r);
    shape.lineTo(x + tileW, y + r);
    shape.quadraticCurveTo(x + tileW, y, x + tileW - r, y);
    shape.lineTo(x + r, y);
    shape.quadraticCurveTo(x, y, x, y + r);

    const geo = new THREE.ShapeGeometry(shape);

    NOTES.forEach((note, i) => {
      const group = new THREE.Group();
      group.userData.note = note.label;
      group.userData.index = i;

      const tex = loader.load(note.url);
      tex.colorSpace = THREE.SRGBColorSpace;

      const mat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.5,
        metalness: 0.1,
        transparent: true,
        side: THREE.DoubleSide
      });

      const mesh = new THREE.Mesh(geo, mat);
      group.add(mesh);

      scene.add(group);
      tiles.push(group);
    });

    const mouse = new THREE.Vector2();
    const ray = new THREE.Raycaster();

    let scroll = 0;
    let velocity = 0;
    let dragging = false;
    let lastX = 0;

    const handlePointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
    };

    const handlePointerUp = () => {
      dragging = false;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!container.current) return;
      
      if (dragging) {
        const dx = e.clientX - lastX;
        velocity += dx * 0.0008;
        lastX = e.clientX;
      }

      const rect = container.current.getBoundingClientRect();
      if (rect) {
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      }
    };

    const handleWheel = (e: WheelEvent) => {
      velocity += -e.deltaY * 0.0002;
    };

    const handleClick = () => {
      ray.setFromCamera(mouse, camera);
      const hits = ray.intersectObjects(scene.children, true);

      if (hits.length) {
        let obj: any = hits[0].object;
        while (obj.parent && !(obj instanceof THREE.Group)) obj = obj.parent;

        if (obj instanceof THREE.Group)
          router.push(`/perfumes?search=${encodeURIComponent(obj.userData.note)}`);
      }
    };

    container.current.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointermove", handlePointerMove);
    container.current.addEventListener("wheel", handleWheel);
    container.current.addEventListener("click", handleClick);

    function animate() {
      requestAnimationFrame(animate);

      velocity *= 0.95;
      scroll += velocity;
      scroll -= 0.003; // Gentle auto-drift

      tiles.forEach((t) => {
        const i = t.userData.index;
        const angle = i * spacing + scroll;

        // Circular Arc Math
        t.position.x = Math.sin(angle) * radius;
        t.position.z = Math.cos(angle) * radius - radius;
        t.rotation.y = -angle;

        // Depth Effects
        const depth = Math.max(0, 1 - Math.abs(t.position.z) / 2000);
        const scale = 0.5 + depth * 0.8;
        t.scale.setScalar(scale);

        t.traverse((o) => {
          if (o instanceof THREE.Mesh) {
            const m = o.material as THREE.MeshStandardMaterial;
            m.opacity = Math.max(0.1, depth);
          }
        });
      });

      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    }

    animate();

    function resize() {
      if (!container.current) return;
      camera.aspect = container.current.clientWidth / container.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.current.clientWidth, container.current.clientHeight);
    }

    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointermove", handlePointerMove);
      renderer.dispose();
      if (container.current?.contains(renderer.domElement))
        container.current.removeChild(renderer.domElement);
    };
  }, [router]);

  return <div ref={container} className="absolute inset-0 w-full h-full" />;
}
