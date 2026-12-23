**Azərbaycanca** · [English](../../en/10-marketing-media/campaign-walkthrough.md) · [Русский](../../ru/10-marketing-media/campaign-walkthrough.md)

# Tam kampaniya: boş vərəqdən yayıma

> Nümunə: Bakıda salonlar üçün onlayn yazılma tətbiqi. Bir həftə, 1 əsas video, 6 qısa variant, 3 dil, xərc təxminən $30.

## 1. Brif (30 dəqiqə)

```text
Act as a marketing strategist. Interview me with at most 8 questions, one at a time, then write a one-page brief:
audience (one real person), their problem in their own words, one promise, proof I really have,
one action to take, tone, words to avoid, and how we will measure success.
Do not invent numbers, reviews or customers. Mark missing proof as [NEED]. Reply in Azerbaijani.
```

Nəticə nümunəsi: "Leyla, 34, 3 ustası olan salonun sahibi. Problem: gündə 20 zəng, həftədə 5 müştəri gəlmir. Vəd: müştəri özü yazılır, xatırlatma özü gedir. Hərəkət: 14 gün pulsuz sına."

## 2. Fikirlər və ssenari (1 saat)

```text
From this brief write 10 hooks for the first 2 seconds, each a different angle: pain, number, question, before/after, mistake.
I choose 3. For each write a 20-second script as a table: seconds, what is on screen, on-screen text (max 6 words), voice.
Spoken lines must sound like a person talking to a friend. No "innovative", "unique", "in today's world".
```

| San. | Ekranda | Yazı | Səs |
| --- | --- | --- | --- |
| 0–3 | Telefon dayanmadan zəng çalır | Yenə zəng? | "Gündə 20 zəng. Əlin isə boyadadır." |
| 3–12 | Tətbiqdə boş saat seçilir | Özü yazılır | "Müştəri özü yazılır, xatırlatma özü gedir." |
| 12–20 | Dolu təqvim, loqo | 14 gün pulsuz | "14 gün pulsuz sına." |

## 3. Səs (15 dəqiqə)

ElevenLabs-də bir səs seçin, üç dildə yazın. Əvvəl səsi hazırlayın, videonu səsin uzunluğuna uyğunlaşdırın, tərsinə yox. → [Səs və musiqi](voice-and-music.md)

## 4. Video (yarım gün)

```text
Using /hyperframes, build a 20-second vertical video (1080x1920) from script.md and voice-az.mp3.
Colours and fonts from DESIGN.md. Real app screenshots are in assets/, do not redraw the interface.
Put all text in one strings file so I can make Russian and English versions. Captions stay inside the safe area.
Render a low-quality preview first and show me frames at 0, 3, 8, 15 and 20 seconds before the final render.
```

→ [Motion video](motion-video.md)

## 5. Variantlar (1 saat)

Bir dəfəyə **yalnız bir şeyi** dəyişin: 3 fərqli giriş × 2 fərqli çağırış = 6 variant. Hər birinin adı `hook-pain_cta-free_az.mp4` kimi olsun ki, nəticəni oxuya biləsiniz.

## 6. Yayım (30 dəqiqə)

| Yer | Format | Qeyd |
| --- | --- | --- |
| Instagram Reels, TikTok, YouTube Shorts | 9:16, 15–30 san. | İlk 2 saniyədə hərəkət və yazı |
| Facebook, lent | 4:5 | Səssiz də anlaşılsın |
| Sayt | 16:9, < 5 MB | Avtomatik oynayan video səssizdir |

Postiz və ya [n8n](../09-automation/n8n.md) ilə planlayın. Linklərə `?utm_source=instagram&utm_campaign=salon_jan&utm_content=hook-pain` əlavə edin.

## 7. Ölçün və təkrarlayın

| Rəqəm | Nə deyir | Pisdirsə |
| --- | --- | --- |
| 3 saniyə baxış | Giriş işləyirmi | Yeni giriş yazın |
| Orta baxış vaxtı | Hekayə maraqlıdırmı | Ortanı qısaldın |
| Klik faizi | Vəd aydındırmı | Çağırışı dəyişin |
| Qeydiyyat | Səhifə vədə uyğundurmu | Səhifənin başlığını videodakı cümlə edin |

Təxminən 1 000 baxışdan sonra ən zəif variantları dayandırın, qalibin girişini yeni 3 variantda işlədin.

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
