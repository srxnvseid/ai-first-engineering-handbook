**Azərbaycanca** · [English](../../en/09-automation/README.md) · [Русский](../../ru/09-automation/README.md)

# Avtomatlaşdırma: n8n, Zapier və başqaları

> Proqramları bir-birinə bağlayıb təkrarlanan işi özü görən axın qurmaq.

![Avtomatlaşdırma axını](../../assets/automation-flow.az.svg)

**Təlimatlar:** [n8n: qurulum və 7 resept](n8n.md) · [Zapier: qurulum və 6 resept](zapier.md)

## 4 söz

- **Trigger:** axını başladan hadisə (yeni e-poçt, saat 09:00, forma).
- **Action:** görülən iş (cədvələ yaz, mesaj göndər).
- **Webhook:** başqa proqramın çağırdığı ünvan.
- **Credential:** xidmətə giriş açarı. Axının içinə yox, ayrıca saxlanır.

## Hansını seçim?

| | n8n | Zapier | Make | Activepieces | Kod |
| --- | --- | --- | --- | --- | --- |
| Kimə | Texniki, həcm böyükdür | Kod bilməyən, tez lazımdır | Vizual, orta | Açıq kodlu alternativ | Məhsulun əsas hissəsi |
| Pulsuz | Öz serverinizdə | 100 tapşırıq/ay, 2 addımlı | saytda baxın | Öz serverinizdə | – |
| Ödənişli | €20/ay (illik): 2 500 icra | $19,99/ay (illik): 750 tapşırıq | saytda baxın | saytda baxın | server |
| Nə sayılır | Bütöv axın = 1 icra | Hər addım = 1 tapşırıq | Əməliyyat | – | – |

**Fərq harada görünür:** gündə 100 sifariş, hər birində 5 addım. n8n-də ayda 3 000 icra, Zapier-də 15 000 tapşırıqdır.

**Nə vaxt kod yazmalı:** axın məhsulunuzun özüdürsə (ödəniş, rezerv), onu [növbə](../01-system-design/03-messaging-and-async/message-queues.md) ilə kodda qurun. n8n və Zapier şirkətin daxili işi üçün əladır.

## Nəyi avtomatlaşdırım?

Bir həftə təkrarlanan işləri yazın. **Dəqiqə × ayda neçə dəfə** hesablayın. Ayda 60 dəqiqədən çox aparan və qaydası aydın olan birinci işdən başlayın.

## Etibarlı axının 6 qaydası

- [ ] Xəta olanda sizə mesaj gəlir (error workflow).
- [ ] Eyni hadisə iki dəfə gəlsə, iş bir dəfə görülür. → [İdempotentlik](../01-system-design/02-reliability-and-resilience/idempotency.md)
- [ ] AI cavabı sabit formadadır və yoxlanılır. → [Strukturlu cavab](../03-ai-systems/structured-output.md)
- [ ] Müştəriyə gedən mesajı ilk ay insan təsdiqləyir.
- [ ] Webhook ünvanı gizli başlıqla (header) qorunur.
- [ ] Axın ixrac olunub git-də saxlanır.

## AI ilə axın qurun

```text
I want to automate: [what happens now, step by step, how often, how many minutes].
Tools I already use: [list]. Budget: [per month].
1. Say honestly if this is worth automating and which tool fits: n8n, Zapier or code.
2. Design the flow as a table: step, app, action, input fields, what to do on error.
3. Show where a person must approve and where the same event could run twice.
4. Give me 5 test cases, including empty and wrong data. Reply in Azerbaijani.
```

- ▶ [n8n Tutorial – Zero to Hero Course](https://www.youtube.com/watch?v=UIf-SlmMays) — freeCodeCamp.org, 3:35:08 (EN)
- ▶ [ПОЛНЫЙ ГАЙД на n8n. ИИ агенты и автоматизации (5+ часовой курс) (Без кода)](https://www.youtube.com/watch?v=tUufFo-JTZQ) — Владимир Карпухин, 5:21:33 (RU)
- ▶ [Zapier AI Tutorial for Beginners: Automation Made Simple 🟧](https://www.youtube.com/watch?v=JtdUgJGI_Oo) — Kevin Stratvert, 19:43 (EN)

---

[Əsas səhifə](../../README.md)
