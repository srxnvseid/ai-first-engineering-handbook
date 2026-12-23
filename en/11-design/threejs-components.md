[Azərbaycanca](../../az/11-design/threejs-components.md) · **English** · [Русский](../../ru/11-design/threejs-components.md)

# three.js: ready components

> 3D in the browser: when you need it, where to get it ready-made and how not to melt a phone.

## Ready sources

| Source | What is there |
| --- | --- |
| [three.js examples](https://threejs.org/examples/) | Hundreds of official examples with code |
| [FreeFrontend: 160+ three.js](https://freefrontend.com/three-js/) | Picked examples: waves, books, liquid, particles |
| [drei](https://github.com/pmndrs/drei) | Ready parts for React: light, shadow, camera, text |
| [React Bits → Backgrounds](https://reactbits.dev) | WebGL backgrounds in one command |
| [Aceternity UI](https://ui.aceternity.com) | 3D card, globe |
| [Poly Haven](https://polyhaven.com) | Free (CC0) models, light, textures |

## 1. Without installing: one HTML file

```html
<!doctype html>
<html lang="en">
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

Save it as `index.html` and open it in a browser.

## 2. In a React project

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
    <div style={{ height: 420 }} role="img" aria-label="3D view of the chair">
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

In Next.js load it with `dynamic(() => import("./ProductViewer"), { ssr: false })`, only when it is near the screen.

## Speed rules

- [ ] The model is under 1–2 MB: `npx gltf-transform optimize in.glb out.glb`.
- [ ] An image of the same size shows until the 3D loads.
- [ ] Drawing stops when it leaves the screen.
- [ ] `prefers-reduced-motion` is respected.
- [ ] Tested on a mid-range phone, not only a computer.

## When not to use 3D?

When it is there only to "look nice". Good reasons: turning a product around, showing a space, explaining something complex. For a background, a 100 KB video or image is often better.

- ▶ [Build a Mindblowing 3D Portfolio Website // Three.js Beginner’s Tutorial](https://www.youtube.com/watch?v=Q7AOvWpIVHU) — Fireship, 15:38 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
