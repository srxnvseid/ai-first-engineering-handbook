[Azərbaycanca](../../az/10-marketing-media/motion-video.md) · [English](../../en/10-marketing-media/motion-video.md) · **Русский**

# Моушн-видео с ИИ

> Видео как код: текст верный, цвета бренда, 50 версий одной командой.

| | HyperFrames | Remotion | RAEA |
| --- | --- | --- | --- |
| Пишется на | HTML, CSS, JS | React | React, TypeScript |
| Силён в | Самый лёгкий старт с агентом, готовые блоки | Зрелый, большое сообщество, плеер в приложении | 3D, игры, кино-сцены |
| Лицензия | Apache-2.0 | Платно компаниям от 4 человек | FSL-1.1 → Apache 2.0 |
| Внимание | Node 22.19+, FFmpeg | Проверьте лицензию | На Windows и Linux пока нестабилен |

## HyperFrames: первое видео за 15 минут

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

Напишите агенту:

```text
Using /hyperframes, make a 10-second product intro: fade-in title "Запись без звонков",
three short benefits one by one, logo at the end. Calm rhythm, one accent colour, no particles, no gradients.
```

```powershell
npx hyperframes render
```

## 7 правил хорошего движения

1. Одно главное движение за раз.
2. Появление 0,3–0,6 секунды, уход быстрее.
3. Текст держится столько, чтобы прочитать дважды.
4. Не используйте линейное движение: берите ease-out.
5. Ставьте движение на акценты голоса.
6. Не больше 2 шрифтов и 1 акцентного цвета.
7. Посмотрите без звука: если всё понятно, видео готово.

## Когда брать генерацию (Runway, Higgsfield, Google)?

Когда нужны реальное место, человек или невозможный кадр. Не используйте для интерфейса и текста: буквы ломаются. Лучше сочетать: 3 секунды генерации + текст и интерфейс из кода.

```text
[Shot] Slow push-in, 35mm, eye level. [Subject] A hairdresser with dye on her gloves looks at a ringing phone.
[Place] Small bright salon in Baku, morning light from the window. [Mood] Tired but warm. [Avoid] text, logos, extra fingers.
```

- ▶ [HeyGen Hyperframes Tutorial for Beginners: Getting Started (Full Guide)](https://www.youtube.com/watch?v=IDkycf5vfhI) — HeyGen, 5:35 (EN)
- ▶ [Remotion - Как создавать видео в ClaudeCode (Opencode)](https://www.youtube.com/watch?v=POgLAzEPUP4) — Продуктивный Совет, 11:21 (RU)
- ▶ [Claude Code Can Now Automate Your Videos (Remotion + Opus 5.5)](https://www.youtube.com/watch?v=6_rCyryA6hg) — Roboverse, 9:53 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
