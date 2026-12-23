**Azərbaycanca** · [English](../../en/10-marketing-media/motion-video.md) · [Русский](../../ru/10-marketing-media/motion-video.md)

# AI ilə motion video

> Videonu kod kimi yazdırmaq: mətn düzgün çıxır, rəng brendə uyğundur, 50 variant bir əmrlə hazırlanır.

| | HyperFrames | Remotion | RAEA |
| --- | --- | --- | --- |
| Yazılır | HTML, CSS, JS | React | React, TypeScript |
| Güclü | Agentlə ən asan başlanğıc, hazır bloklar | Yetkin, böyük icma, tətbiq içində pleyer | 3D, oyun, kinematik səhnələr |
| Lisenziya | Apache-2.0 | 4+ nəfərlik şirkətə pullu | FSL-1.1 → Apache 2.0 |
| Diqqət | Node 22.19+, FFmpeg | Lisenziyanı yoxlayın | Windows və Linux-da hələ sabit deyil |

## HyperFrames: ilk video 15 dəqiqəyə

```powershell
winget install OpenJS.NodeJS.LTS Gyan.FFmpeg
```

```powershell
npx hyperframes init my-video
```

```powershell
cd my-video
npx skills add heygen-com/hyperframes
npx hyperframes preview
```

Agentə yazın:

```text
Using /hyperframes, make a 10-second product intro: fade-in title "Zəngsiz rezervasiya",
three short benefits one by one, logo at the end. Calm rhythm, one accent colour, no particles, no gradients.
```

```powershell
npx hyperframes render
```

## Yaxşı hərəkətin 7 qaydası

1. Bir anda bir əsas hərəkət olsun.
2. Giriş 0,3–0,6 saniyə, çıxış ondan qısa.
3. Yazı ən azı iki dəfə oxunacaq qədər qalsın.
4. Xətti hərəkət işlətməyin: sürətlənib yavaşısın (ease-out).
5. Hərəkəti səsin vurğusuna salın.
6. Ən çox 2 şrift və 1 vurğu rəngi.
7. Səssiz baxın: hələ aydındırsa, video hazırdır.

## Model videosu (Runway, Higgsfield, Google) nə vaxt?

Real məkan, insan və ya mümkün olmayan kadr lazım olanda. İnterfeys və mətn üçün işlətməyin: hərfləri pozur. Ən yaxşı nəticə ikisinin birləşməsidir: 3 saniyəlik generasiya olunmuş kadr + kodla yazılmış mətn və interfeys.

```text
[Shot] Slow push-in, 35mm, eye level. [Subject] A hairdresser with dye on her gloves looks at a ringing phone.
[Place] Small bright salon in Baku, morning light from the window. [Mood] Tired but warm. [Avoid] text, logos, extra fingers.
```

- ▶ [HeyGen Hyperframes Tutorial for Beginners: Getting Started (Full Guide)](https://www.youtube.com/watch?v=IDkycf5vfhI) — HeyGen, 5:35 (EN)
- ▶ [Claude Code Can Now Automate Your Videos (Remotion + Opus 5.5)](https://www.youtube.com/watch?v=6_rCyryA6hg) — Roboverse, 9:53 (EN)
- ▶ [Remotion - Как создавать видео в ClaudeCode (Opencode)](https://www.youtube.com/watch?v=POgLAzEPUP4) — Продуктивный Совет, 11:21 (RU)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
