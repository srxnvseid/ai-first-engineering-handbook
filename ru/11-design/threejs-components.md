[Azərbaycanca](../../az/11-design/threejs-components.md) · [English](../../en/11-design/threejs-components.md) · **Русский**

# three.js: готовые компоненты

> 3D в браузере: когда нужно, где взять готовое и как не перегреть телефон.

## Готовые источники

| Источник | Что есть |
| --- | --- |
| [three.js examples](https://threejs.org/examples/) | Сотни официальных примеров с кодом |
| [FreeFrontend: 160+ three.js](https://freefrontend.com/three-js/) | Подборка: волны, книги, жидкость, частицы |
| [drei](https://github.com/pmndrs/drei) | Готовые части для React: свет, тень, камера, текст |
| [React Bits → Backgrounds](https://reactbits.dev) | WebGL-фоны одной командой |
| [Aceternity UI](https://ui.aceternity.com) | 3D-карточка, глобус |
| [Poly Haven](https://polyhaven.com) | Бесплатные (CC0) модели, свет, текстуры |

## 1. Без установки: один HTML-файл

```html
<!doctype html>
<html lang="ru">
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

Сохраните как `index.html` и откройте в браузере.

## 2. В проекте на React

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
    <div style={{ height: 420 }} role="img" aria-label="3D-вид стула">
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

В Next.js подключайте через `dynamic(() => import("./ProductViewer"), { ssr: false })` и только рядом с экраном.

## Правила скорости

- [ ] Модель меньше 1–2 МБ: `npx gltf-transform optimize in.glb out.glb`.
- [ ] До загрузки 3D показана картинка того же размера.
- [ ] Вне экрана отрисовка останавливается.
- [ ] Учитывается `prefers-reduced-motion`.
- [ ] Проверено на среднем телефоне, а не только на компьютере.

## Когда 3D не нужно?

Когда только «для красоты». Хорошие причины: повертеть товар, показать помещение, объяснить сложное. Для фона часто лучше видео или картинка на 100 КБ.

- ▶ [Создание красивого 3D сайта на Three.js](https://www.youtube.com/watch?v=go01B9Xd0HM) — WebDesign Master, 1:02:02 (RU)
- ▶ [Build a Mindblowing 3D Portfolio Website // Three.js Beginner’s Tutorial](https://www.youtube.com/watch?v=Q7AOvWpIVHU) — Fireship, 15:38 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
