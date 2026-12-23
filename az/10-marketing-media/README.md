**Azərbaycanca** · [English](../../en/10-marketing-media/README.md) · [Русский](../../ru/10-marketing-media/README.md)

# AI ilə marketinq və media

> Reklam kampaniyası üçün video, səs, şəkil və mətn: hansı alət, neçəyə, hansı ardıcıllıqla.

![Kampaniya xətti](../../assets/marketing-pipeline.az.svg)

**Bu bölmədə:** [Tam kampaniya nümunəsi](campaign-walkthrough.md) · [Motion video](motion-video.md) · [Səs və musiqi](voice-and-music.md)

## Seçim

| Mənə lazımdır | Başlayın | Niyə |
| --- | --- | --- |
| Mətn və loqo ilə hərəkətli reklam | HyperFrames, RAEA, Remotion | Kod kimi yazılır: mətn həmişə düzgün, dəyişmək asan |
| Real görünüşlü səhnə | Runway, Higgsfield, Google Flow | Modellə yaradılır, 5–10 saniyəlik kliplər |
| Danışan aparıcı | HeyGen | Bir mətn, çox dil |
| Diktor səsi | ElevenLabs, Google AI Studio | Az, ru, en səslər |
| Məhsul nümayişi | Recordly | Ekran yazısını özü gözəlləşdirir |
| Şəkil və banner | Google AI Studio (Nano Banana), ChatGPT | Şəkildə mətni düzgün yazır |
| Yayım cədvəli | Postiz | Açıq kod, bütün şəbəkələr bir yerdə |

## Alətlər və qiymətlər

Yoxlanılıb: 23 dekabr 2026. Aylıq qiymətlər.

### Kodla video (açıq mənbə)

| Repo | Nə edir | ★ | Yeniləndi | Lisenziya |
| --- | --- | --- | --- | --- |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | HTML-dən video, 200+ hazır effekt | 113k | 2026-12-23 | Apache-2.0 |
| [remotion-dev/remotion](https://github.com/remotion-dev/remotion) | React ilə video. 3 nəfərə qədər şirkətə pulsuz | 81k | 2026-12-23 | * |
| [shinyobjectz/raea](https://github.com/shinyobjectz/raea) | AI-a deyirsiniz, o, React/TypeScript ilə video və 3D yazır | 7k | 2026-12-23 | * |
| [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | Kodla yazılmış 99 film üslubu | 32k | 2026-11-26 | * |
| [bangtutorial/bang-motion](https://github.com/bangtutorial/bang-motion) | Brauzer motion qrafikası üçün skill | 4k | 2026-09-15 | MIT |
| [doorlessai/explainer-video](https://github.com/doorlessai/explainer-video) | Məşhur izah videolarının üslubları | 6k | 2026-12-20 | MIT |
| [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | Mövzudan avtomatik qısa video | 150k | 2026-12-23 | MIT |
| [jub0t/Concat](https://github.com/jub0t/Concat) | Pulsuz montaj proqramı (CapCut əvəzi), MCP ilə | 29k | 2026-12-23 | AGPL-3.0 |
| [webadderallorg/Recordly](https://github.com/webadderallorg/Recordly) | Ekran yazısından səliqəli demo | 39k | 2026-12-20 | AGPL-3.0 |
| [gitroomhq/postiz-app](https://github.com/gitroomhq/postiz-app) | Sosial şəbəkələrə planlı yayım | 44k | 2026-12-23 | AGPL-3.0 |

### Xidmətlər

| Xidmət | Pulsuz | Ödənişli |
| --- | --- | --- |
| [ElevenLabs](https://elevenlabs.io/pricing) | 10 000 kredit/ay | Starter $6 (30K), Creator $22 (121K), Pro $99 (600K) |
| [HeyGen](https://www.heygen.com/pricing) | ayda 3 video | Creator $29, Pro $49 |
| [Runway](https://runwayml.com/pricing) | 125 kredit, bir dəfə | Standard $15 ($12 illik), Pro $35 ($28), Max $95 ($76) |
| [Higgsfield](https://higgsfield.ai) | saytda | saytda |
| [Google AI Studio](https://aistudio.google.com) | sınaq var | şəkil ≈ $0,034-dən |
| Remotion | fərdi və ≤ 3 nəfərlik şirkət | $25/nəfər, ən azı $100/ay |
| [LottieFiles](https://lottiefiles.com/free-animations) | pulsuz animasiyalar | saytda |

## Hüquq və etika

- [ ] Səsi və üzü klonlanan insanın yazılı razılığı var.
- [ ] Platformanın tələb etdiyi yerdə "AI ilə yaradılıb" etiketi qoyulub.
- [ ] Rəy, müştəri və rəqəm uydurulmayıb.
- [ ] Planın kommersiya istifadəsinə icazə verdiyi yoxlanılıb: pulsuz planlar çox vaxt vermir.
- [ ] Musiqinin lisenziyası var.

- ▶ [Generate Image & Video with ElevenLabs (Full Tutorial)](https://www.youtube.com/watch?v=BmMxkpm12vc) — ElevenLabs, 7:26 (EN)
- ▶ [ElevenLabs — полный обзор всех функций! Голос, музыка, видео, дубляж, аудиокниги](https://www.youtube.com/watch?v=BUTGctCAdwo) — Yevgeniy Kovalenko, 13:41 (RU)
- ▶ [Claude Code Can Now Automate Your Videos (Remotion + Opus 5.5)](https://www.youtube.com/watch?v=6_rCyryA6hg) — Roboverse, 9:53 (EN)
- ▶ [Remotion - Как создавать видео в ClaudeCode (Opencode)](https://www.youtube.com/watch?v=POgLAzEPUP4) — Продуктивный Совет, 11:21 (RU)
- ▶ [HeyGen Hyperframes Tutorial for Beginners: Getting Started (Full Guide)](https://www.youtube.com/watch?v=IDkycf5vfhI) — HeyGen, 5:35 (EN)

---

[Əsas səhifə](../../README.md)
