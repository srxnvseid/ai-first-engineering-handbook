**Azərbaycanca** · [English](../../en/11-design/threejs-components.md) · [Русский](../../ru/11-design/threejs-components.md)

# three.js: hazır komponentlər

> Brauzerdə 3D: nə vaxt lazımdır, haradan hazır götürmək və telefonu necə yandırmamaq.

## Hazır mənbələr

| Mənbə | Nə var |
| --- | --- |
| [three.js examples](https://threejs.org/examples/) | Rəsmi yüzlərlə nümunə, kodu ilə |
| [FreeFrontend: 160+ three.js](https://freefrontend.com/three-js/) | Seçilmiş nümunələr: dalğa, kitab, maye, hissəciklər |
| [drei](https://github.com/pmndrs/drei) | React üçün hazır hissələr: işıq, kölgə, kamera, mətn |
| [React Bits → Backgrounds](https://reactbits.dev) | Bir əmrlə qurulan WebGL fonlar |
| [Aceternity UI](https://ui.aceternity.com) | 3D kart, qlobus |
| [Poly Haven](https://polyhaven.com) | Pulsuz (CC0) model, işıq, tekstura |

## 1. Quraşdırmadan: bir HTML faylı

```html
<!doctype html>
<html lang="az">
<meta charset="utf-8"><meta name="viewport" content="width=device-width">
<style>body{margin:0;background:#faf7f2}canvas{display:block}</style>
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.module.js"}}</script>
<script type="module">
import * as THREE from "three";
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 100);
camera.position.z = 5;
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));          // phones report 3 or more: too heavy
document.body.append(renderer.domElement);

const shape = new THREE.Mesh(
  new THREE.TorusKnotGeometry(1, 0.32, 160, 24),
  new THREE.MeshStandardMaterial({ color: 0xb4532a, roughness: 0.35 }),
);
scene.add(shape, new THREE.HemisphereLight(0xffffff, 0x8a7a66, 2.2));
const sun = new THREE.DirectionalLight(0xffffff, 2.5); sun.position.set(3, 4, 5); scene.add(sun);

function resize() {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight); renderer.render(scene, camera);
}
addEventListener("resize", resize); resize();

if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
  renderer.setAnimationLoop((t) => { shape.rotation.y = t / 4000; shape.rotation.x = t / 9000; renderer.render(scene, camera); });
</script>
</html>
```

Faylı `index.html` adı ilə saxlayıb brauzerdə açın.

## 2. React layihəsində

```powershell
npm install three @react-three/fiber @react-three/drei
```

```tsx
"use client";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Float, OrbitControls, useGLTF } from "@react-three/drei";
import { Suspense } from "react";

function Product() {
  const { scene } = useGLTF("/models/chair.glb");
  return <primitive object={scene} />;
}

export default function ProductViewer() {
  return (
    <div style={{ height: 420 }} role="img" aria-label="Stulun 3D görünüşü">
      <Canvas dpr={[1, 2]} camera={{ position: [0, 1, 4], fov: 40 }} frameloop="demand">
        <hemisphereLight intensity={1.4} />
        <directionalLight position={[3, 4, 5]} intensity={2} />
        <Suspense fallback={null}>
          <Float speed={1.2} rotationIntensity={0.3}><Product /></Float>
          <ContactShadows position={[0, -1, 0]} opacity={0.4} blur={2.5} />
        </Suspense>
        <OrbitControls enablePan={false} enableZoom={false} />
      </Canvas>
    </div>
  );
}
```

Next.js-də səhifəyə `dynamic(() => import("./ProductViewer"), { ssr: false })` ilə, yalnız ekrana yaxınlaşanda yükləyin.

## Sürət qaydaları

- [ ] Model 1–2 MB-dan kiçikdir: `npx gltf-transform optimize in.glb out.glb`.
- [ ] 3D yüklənənə qədər eyni ölçüdə şəkil görünür.
- [ ] Ekrandan çıxanda çəkmə dayanır.
- [ ] `prefers-reduced-motion` nəzərə alınır.
- [ ] Orta səviyyəli telefonda sınanıb, yalnız kompüterdə yox.

## Nə vaxt 3D lazım deyil?

Yalnız "gözəl görünsün" deyə qoyulursa. Yaxşı səbəblər: məhsulu fırlatmaq, məkanı göstərmək, mürəkkəb şeyi izah etmək. Fon üçün 100 KB-lıq video və ya şəkil çox vaxt daha yaxşıdır.

- ▶ [Build a Mindblowing 3D Portfolio Website // Three.js Beginner’s Tutorial](https://www.youtube.com/watch?v=Q7AOvWpIVHU) — Fireship, 15:38 (EN)
- ▶ [Создание красивого 3D сайта на Three.js](https://www.youtube.com/watch?v=go01B9Xd0HM) — WebDesign Master, 1:02:02 (RU)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
