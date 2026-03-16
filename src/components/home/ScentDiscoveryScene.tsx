
"use client";

import { useEffect, useRef, useMemo } from "react";
import * as THREE from "three";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";

interface NoteInfo {
  label: string;
  subtitle: string;
  description: string;
  url: string;
}

const DEFAULT_NOTES: NoteInfo[] = [
  {
    label: "100% Natural",
    subtitle: "Pure Botanical Essence",
    description: "Pure, botanical essences crafted without synthetic compromise for a truly organic sensory experience.",
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2F100%25%20Natural.png?alt=media&token=3f92bafb-c684-4f3d-b1df-34537c4d514c"
  },
  {
    label: "Citrus & Fresh",
    subtitle: "Vibrant Mediterranean Morning",
    description: "Zesty, vibrant notes that capture the essence of Mediterranean sunlight and morning dew.",
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FCitrus%20%26%20Fresh.png?alt=media&token=22127941-ea73-4669-aa21-63f5067918e4"
  },
  {
    label: "Floral",
    subtitle: "Romantic Garden Twilight",
    description: "Elegant blooms that evoke the romantic mystery of a garden at twilight, unfolding layer by layer.",
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FFloral.png?alt=media&token=baa5f1cd-ecef-48b1-a725-ed886b6a92fc"
  },
  {
    label: "Fresh & Herbal",
    subtitle: "Aromatic Clarity & Focus",
    description: "Aromatic herbs and crisp mountain air designed for clarity, rejuvenation, and natural focus.",
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FFresh%20%26%20Herbal.png?alt=media&token=feea45c5-dd26-4f9c-8a1d-2dd302593363"
  },
  {
    label: "Fruity",
    subtitle: "Playful Modern Sparkle",
    description: "Succulent, sun-ripened fruits that add a playful, modern sparkle to your individual sensory profile.",
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FFruity.png?alt=media&token=7575f2e9-14bc-4e00-aaaa-35ed159f7ba6"
  },
  {
    label: "Resinous",
    subtitle: "Ancient Meditative Wisdom",
    description: "Sacred, warm resins that ground the spirit with ancient wisdom and deep, meditative comfort.",
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FResinous.png?alt=media&token=fe89046d-e26c-4c28-84e2-28ebb7c9b4ac"
  },
  {
    label: "Sweet & Warm",
    subtitle: "Golden Solar Embrace",
    description: "Comforting, honeyed notes that wrap the senses in a golden, solar embrace of pure luxury.",
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FSweet%20%26%20Warm.png?alt=media&token=66372385-fb2b-49d2-a701-8cb1f0aa1a63"
  },
  {
    label: "Sweet",
    subtitle: "A soft, enveloping warmth reminiscent of vanilla, honey, and ripe fruit.",
    description: "Sweet — a soft, enveloping warmth reminiscent of vanilla, honey, and ripe fruit. Sugary and comforting, with a creamy richness that feels indulgent and gently lingering.",
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FSweet.png?alt=media&token=1a0039bd-06d8-45b8-8bfa-acbfd52889b6"
  },
  {
    label: "Warm",
    subtitle: "Timeless Natural Energy",
    description: "Solar, amber-rich accords that resonate with inner strength and the timeless energy of nature.",
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FWarm.png?alt=media&token=4c10fc6f-7e31-416c-8f30-782beb9ef182"
  },
  {
    label: "Woody & Earthy",
    subtitle: "Deep Rooted Heritage",
    description: "Deep forest roots and ancient barks for a powerful, grounded presence that honors the earth's heritage.",
    url: "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FWoody%20%26%20Earthy.png?alt=media&token=84b79ecf-108b-4d97-9745-9b7e5bcee0ef"
  }
];

interface ScentDiscoverySceneProps {
  onSelectNote: (note: { label: string; subtitle: string; description: string; url: string }) => void;
}

export function ScentDiscoveryScene({ onSelectNote }: ScentDiscoverySceneProps) {
  const container = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(0);
  const db = useFirestore();
  
  const tilesQuery = useMemoFirebase(() => collection(db, 'carouselTiles'), [db]);
  const { data: remoteTiles } = useCollection(tilesQuery);
  
  const activeNotes = useMemo(() => {
    if (remoteTiles && remoteTiles.length > 0) {
      return [...remoteTiles].sort((a, b) => (a.order || 0) - (b.order || 0)).map(tile => ({
        label: tile.label,
        subtitle: tile.subtitle || "The Essence Collection",
        description: tile.description,
        url: tile.url
      }));
    }
    return DEFAULT_NOTES;
  }, [remoteTiles]);

  useEffect(() => {
    if (!container.current || !activeNotes.length) return;

    const scene = new THREE.Scene();
    scene.background = null;
    scene.fog = new THREE.Fog(0xf9f5ed, 2000, 8000);

    const initialWidth = container.current.clientWidth || 800;
    const initialHeight = container.current.clientHeight || 600;

    const camera = new THREE.PerspectiveCamera(
      50,
      initialWidth / initialHeight,
      0.1,
      10000
    );
    camera.position.z = 900;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 2));
    renderer.setSize(initialWidth, initialHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    container.current.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 3.5)); 
    const light = new THREE.DirectionalLight(0xffffff, 4.0); 
    light.position.set(5, 5, 5);
    scene.add(light);

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");

    function createTextTexture(text: string, fontSize: number, bold: boolean = false, color: string = '#FFFFFF') {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      canvas.width = 1024;
      canvas.height = 256;

      ctx.font = `${bold ? '700' : '400'} ${fontSize}px Playfair Display, serif`;
      ctx.fillStyle = color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.letterSpacing = '3px';
      
      ctx.shadowColor = 'rgba(0,0,0,0.8)';
      ctx.shadowBlur = 15;
      ctx.shadowOffsetX = 3;
      ctx.shadowOffsetY = 3;
      
      ctx.fillText(text.toUpperCase(), canvas.width / 2, canvas.height / 2);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    function createButtonTexture(text: string, color: string, bgColor: string) {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      canvas.width = 1024;
      canvas.height = 256;

      const btnW = 820;
      const btnH = 160;
      const x = (canvas.width - btnW) / 2;
      const y = (canvas.height - btnH) / 2;
      const r = btnH / 2;

      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + btnW - r, y);
      ctx.arcTo(x + btnW, y, x + btnW, y + r, r);
      ctx.arcTo(x + btnW, y + btnH, x + btnW - r, y + btnH, r);
      ctx.lineTo(x + r, y + btnH);
      ctx.arcTo(x, y + btnH, x, y + btnH - r, r);
      ctx.arcTo(x, y, x + r, y, r);
      ctx.closePath();

      ctx.fillStyle = bgColor;
      ctx.fill();

      ctx.font = `400 48px League Spartan, sans-serif`;
      ctx.fillStyle = color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.letterSpacing = '10px';
      ctx.fillText(text.toUpperCase(), canvas.width / 2, canvas.height / 2 + 5);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    const tiles: THREE.Group[] = [];
    const radius = 950;
    const spacing = (Math.PI * 2) / activeNotes.length;
    const tileW = 350;
    const tileH = 620;

    const shape = new THREE.Shape();
    const cornerR = 40;
    const sx = -tileW / 2;
    const sy = -tileH / 2;
    
    shape.moveTo(sx, sy + cornerR);
    shape.lineTo(sx, sy + tileH - cornerR);
    shape.quadraticCurveTo(sx, sy + tileH, sx + cornerR, sy + tileH);
    shape.lineTo(sx + tileW - cornerR, sy + tileH);
    shape.quadraticCurveTo(sx + tileW, sy + tileH, sx + tileW, sy + tileH - cornerR);
    shape.lineTo(sx + tileW, sy + cornerR);
    shape.quadraticCurveTo(sx + tileW, sy, sx + tileW - cornerR, sy);
    shape.lineTo(sx + cornerR, sy);
    shape.quadraticCurveTo(sx, sy, sx, sy + cornerR);

    const geo = new THREE.ShapeGeometry(shape);
    geo.computeBoundingBox();
    const bb = geo.boundingBox!;
    const size = new THREE.Vector2(bb.max.x - bb.min.x, bb.max.y - bb.min.y);
    const posAttribute = geo.getAttribute('position');
    const uvArray = new Float32Array(posAttribute.count * 2);

    for (let i = 0; i < posAttribute.count; i++) {
      uvArray[i * 2] = (posAttribute.getX(i) - bb.min.x) / size.x;
      uvArray[i * 2 + 1] = (posAttribute.getY(i) - bb.min.y) / size.y;
    }
    geo.setAttribute('uv', new THREE.BufferAttribute(uvArray, 2));

    activeNotes.forEach((note, i) => {
      const group = new THREE.Group();
      group.userData = { label: note.label, subtitle: note.subtitle, description: note.description, url: note.url, index: i };

      const tex = loader.load(note.url, (t) => {
        t.colorSpace = THREE.SRGBColorSpace;
        t.needsUpdate = true;
      });
      const mat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.3,
        metalness: 0.1,
        transparent: true,
        side: THREE.DoubleSide
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData.baseOpacity = 1.0;
      group.add(mesh);

      const reflectionMat = mat.clone() as THREE.MeshStandardMaterial;
      reflectionMat.roughness = 0.9;
      reflectionMat.metalness = 0.0;
      const reflectionMesh = new THREE.Mesh(geo, reflectionMat);
      reflectionMesh.scale.y = -1;
      reflectionMesh.position.y = -tileH - 4;
      reflectionMesh.userData.baseOpacity = 0.08;
      reflectionMesh.userData.isReflection = true;
      group.add(reflectionMesh);

      const labelTex = createTextTexture(note.label, 62, true, '#FFFFFF');
      if (labelTex) {
        const labelGeo = new THREE.PlaneGeometry(320, 100);
        const labelMat = new THREE.MeshBasicMaterial({ map: labelTex, transparent: true });
        const labelMesh = new THREE.Mesh(labelGeo, labelMat);
        labelMesh.position.y = -260;
        labelMesh.position.z = 2;
        labelMesh.userData.baseOpacity = 1.0;
        group.add(labelMesh);
      }

      const ctaTex = createButtonTexture("Begin Discovery", '#FFFFFF', '#DDB450');
      if (ctaTex) {
        const ctaGeo = new THREE.PlaneGeometry(320, 80);
        const ctaMat = new THREE.MeshBasicMaterial({ map: ctaTex, transparent: true });
        const ctaMesh = new THREE.Mesh(ctaGeo, ctaMat);
        ctaMesh.userData = { isButton: true, baseOpacity: 1.0 };
        ctaMesh.position.y = 260;
        ctaMesh.position.z = 2;
        group.add(ctaMesh);
      }

      scene.add(group);
      tiles.push(group);
    });

    const mouse = new THREE.Vector2();
    const ray = new THREE.Raycaster();

    let scroll = -0.8; 
    let velocity = 0.12; 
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
      if (dragging) {
        const dx = e.clientX - lastX;
        velocity += dx * 0.0008;
        lastX = e.clientX;
      }
      if (!container.current) return;
      const rect = container.current.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handleWheel = (e: WheelEvent) => {
      velocity += -e.deltaY * 0.0002;
    };

    const handleClick = () => {
      ray.setFromCamera(mouse, camera);
      const hits = ray.intersectObjects(scene.children, true);
      if (hits.length) {
        const hitObject = hits[0].object;
        
        let obj: any = hitObject;
        while (obj && !(obj instanceof THREE.Group && obj.userData.label)) {
          obj = obj.parent;
        }

        if (obj && obj.userData.label) {
          onSelectNote({
            label: obj.userData.label,
            subtitle: obj.userData.subtitle,
            description: obj.userData.description,
            url: obj.userData.url
          });
        }
      }
    };

    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries.length || !container.current) return;
      const { width, height } = entries[0].contentRect;
      if (width > 0 && height > 0) {
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      }
    });
    resizeObserver.observe(container.current);

    container.current.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointermove", handlePointerMove);
    container.current.addEventListener("wheel", handleWheel, { passive: true });
    container.current.addEventListener("click", handleClick);

    const animate = () => {
      requestRef.current = requestAnimationFrame(animate);
      velocity *= 0.92;
      scroll += velocity;
      scroll -= 0.003; 

      tiles.forEach((t) => {
        const i = t.userData.index;
        const angle = i * spacing + scroll;
        t.position.x = Math.sin(angle) * radius;
        t.position.z = Math.cos(angle) * radius - radius;
        t.rotation.y = -angle;

        const depth = Math.max(0, 1 - Math.abs(t.position.z) / 3500);
        const scale = 0.5 + depth * 0.7;
        t.scale.setScalar(scale);

        t.traverse((o) => {
          if (o instanceof THREE.Mesh) {
            const m = o.material as THREE.MeshStandardMaterial | THREE.MeshBasicMaterial;
            const baseOp = o.userData.baseOpacity ?? 1.0;
            m.opacity = baseOp; 
          }
        });
      });

      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      resizeObserver.disconnect();
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointermove", handlePointerMove);
      
      if (container.current) {
        container.current.removeEventListener("pointerdown", handlePointerDown);
        container.current.removeEventListener("wheel", handleWheel);
        container.current.removeEventListener("click", handleClick);
        if (container.current.contains(renderer.domElement)) {
          container.current.removeChild(renderer.domElement);
        }
      }
      renderer.dispose();
      geo.dispose();
    };
  }, [onSelectNote, activeNotes]);

  return <div ref={container} className="absolute inset-0 w-full h-full" />;
}
