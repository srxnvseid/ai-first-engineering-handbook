[Azərbaycanca](../../az/10-marketing-media/motion-video.md) · **English** · [Русский](../../ru/10-marketing-media/motion-video.md)

# Motion video with AI

> Have video written as code: text is correct, colours match the brand and 50 versions take one command.

| | HyperFrames | Remotion | RAEA |
| --- | --- | --- | --- |
| Written in | HTML, CSS, JS | React | React, TypeScript |
| Strong at | Easiest start with an agent, ready blocks | Mature, large community, in-app player | 3D, games, cinematic scenes |
| Licence | Apache-2.0 | Paid for companies of 4+ | FSL-1.1 → Apache 2.0 |
| Watch out | Node 22.19+, FFmpeg | Check the licence | Not stable yet on Windows and Linux |

## HyperFrames: first video in 15 minutes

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

Tell your agent:

```text
Using /hyperframes, make a 10-second product intro: fade-in title "Booking without calls",
three short benefits one by one, logo at the end. Calm rhythm, one accent colour, no particles, no gradients.
```

```powershell
npx hyperframes render
```

## 7 rules of good motion

1. One main movement at a time.
2. Enter in 0.3–0.6 seconds, leave faster.
3. Keep text long enough to read twice.
4. Avoid linear motion: use ease-out.
5. Place movement on the beats of the voice.
6. At most 2 fonts and 1 accent colour.
7. Watch it without sound: if it is still clear, it is ready.

## When to use generated video (Runway, Higgsfield, Google)?

When you need a real place, a person or an impossible shot. Do not use it for interfaces and text: it breaks letters. The best result combines both: a 3-second generated shot plus text and interface from code.

```text
[Shot] Slow push-in, 35mm, eye level. [Subject] A hairdresser with dye on her gloves looks at a ringing phone.
[Place] Small bright salon in Baku, morning light from the window. [Mood] Tired but warm. [Avoid] text, logos, extra fingers.
```

- ▶ [HeyGen Hyperframes Tutorial for Beginners: Getting Started (Full Guide)](https://www.youtube.com/watch?v=IDkycf5vfhI) — HeyGen, 5:35 (EN)
- ▶ [Claude Code Can Now Automate Your Videos (Remotion + Opus 5.5)](https://www.youtube.com/watch?v=6_rCyryA6hg) — Roboverse, 9:53 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
