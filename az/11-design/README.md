**Azərbaycanca** · [English](../../en/11-design/README.md) · [Русский](../../ru/11-design/README.md)

# Dizayn: ilham, komponentlər və 3D

> AI ilə qurulan saytın "AI saytı" kimi görünməməsi üçün mənbələr və iş qaydası.

**Bu bölmədə:** [three.js: hazır komponentlər](threejs-components.md)

## İş qaydası

```mermaid
flowchart LR
  A[3 nümunə tap] --> B[DESIGN.md yaz] --> C[Bir ekran qur] --> D[Skrinşotla müqayisə] --> E[Qalan ekranlar]
  D --> C
```

1. **Nümunə:** Mobbin, Landbook və ya Recent-dən 3 şəkil götürün. Hər biri üçün nəyi bəyəndiyinizi yazın: "boşluq", "başlıq ölçüsü".
2. **DESIGN.md:** rənglər, şriftlər, boşluqlar, qadağalar. [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) hazır nümunələr verir.
3. **Bir ekran:** bütün saytı yox, yalnız birini qurdurun və düzəldin.
4. **Müqayisə:** agent skrinşot çəksin və fərqləri siyahı etsin.

### Hazır DESIGN.md başlanğıcı

```markdown
# Design
Feeling: a calm, well-lit salon. Not a tech startup.
Colours: background #FAF7F2, text #1F1B16, accent #B4532A (only for the main button). No gradients.
Type: headings "Fraunces" 600, text "Inter" 400/500. Sizes 14 / 16 / 20 / 28 / 44. Line length under 70 characters.
Space: steps of 8. Sections 96 on desktop, 56 on mobile. Corners 10. Borders instead of shadows.
Motion: 200 ms ease-out, only on things the user touches. Respect prefers-reduced-motion.
Never: purple gradients, three equal cards with icons, emoji as icons, centred paragraphs, fake reviews.
States: every screen has empty, loading, error and long-text versions. Azerbaijani words are long: test with real text.
```

## İlham saytları

| Sayt | Nə tapılır | Qiymət |
| --- | --- | --- |
| [Mobbin](https://mobbin.com) | Real tətbiqlərin ekranları və axınları, MCP | məhdud pulsuz; Pro $10/ay (illik) |
| [Landbook](https://land-book.com) | Sayt və bölmə qalereyası | pulsuz + Pro |
| [Recent](https://recent.design) | Seçilmiş veb, motion, loqo işləri | pulsuz |
| [Dark Design](https://dark.design) | Tünd fonlu saytlar | pulsuz |
| [Dribbble](https://dribbble.com) | Vizual ideyalar (hamısı real məhsul deyil) | pulsuz |

## Hazır komponentlər və alətlər

| Ad | Nədir | Qeyd |
| --- | --- | --- |
| [shadcn/ui](https://ui.shadcn.com) | React komponentlərinin əsası, kod sizdə qalır | pulsuz |
| [tweakcn](https://tweakcn.com) | shadcn üçün mövzu redaktoru | pulsuz |
| [React Bits](https://reactbits.dev) | 239 animasiyalı komponent | pulsuz + Pro; lisenziyanı oxuyun |
| [Aceternity UI](https://ui.aceternity.com) | 119+ hərəkətli blok, Tailwind + Motion | pulsuz + ödənişli şablonlar |
| [Magic UI](https://magicui.design) | Landing səhifə effektləri | açıq kod |
| [lucide-animated](https://lucide-animated.com) | Hərəkətli ikonlar | MIT |
| [LottieFiles](https://lottiefiles.com/free-animations) | Hazır kiçik animasiyalar | pulsuz + ödənişli |
| [CodeFronts](https://codefronts.com) | Kopyalanan CSS və Tailwind nümunələri | pulsuz |
| [unDraw](https://undraw.co) | Rəngi dəyişən illüstrasiyalar | pulsuz |
| [Ultramock](https://ultramock.io) | Cihaz maketləri | saytda |
| [ForgeGUI](https://www.forgegui.com) | Oyun interfeysi elementləri AI ilə | sınaq var |
| [TinyPNG](https://tinypng.com) | Şəkil sıxma | pulsuz limit |
| [JSON Crack](https://jsoncrack.com) | JSON-u sxem kimi göstərir | pulsuz |
| [websiteprompts.ai](https://websiteprompts.ai) | Sayt üçün hazır promptlar | saytda |

### Komponent əlavə etmək

```powershell
npx shadcn@latest init
```

```powershell
npx shadcn@latest add button dialog form
```

```powershell
npx shadcn@latest add @react-bits/SplitText-TS-TW
```

## "AI görünüşünü" necə tanımalı?

- [ ] Bənövşəyi-mavi gradient və parıltı yoxdur.
- [ ] Üç eyni kart + ikon düzülüşü yoxdur.
- [ ] Başlıq konkretdir: nə, kimə. "Gələcəyi dəyiş" yox.
- [ ] Şəkillər real məhsuldandır.
- [ ] Kontrast ən azı 4,5:1, düymə ən azı 44 piksel.
- [ ] Klaviatura ilə hər yerə çatmaq olur.

Skill-lər: [impeccable, frontend-design, web-design-guidelines](../07-skills-and-workflows/README.md)

- ▶ [Build a Mindblowing 3D Portfolio Website // Three.js Beginner’s Tutorial](https://www.youtube.com/watch?v=Q7AOvWpIVHU) — Fireship, 15:38 (EN)
- ▶ [Создание красивого 3D сайта на Three.js](https://www.youtube.com/watch?v=go01B9Xd0HM) — WebDesign Master, 1:02:02 (RU)

---

[Əsas səhifə](../../README.md)
