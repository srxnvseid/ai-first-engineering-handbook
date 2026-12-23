**Azərbaycanca** · [English](../../en/09-automation/zapier.md) · [Русский](../../ru/09-automation/zapier.md)

# Zapier: qurulum və 6 resept

> Kod və server olmadan 5 dəqiqəyə iki proqramı birləşdirmək.

**Planlar (23 dekabr 2026).** Free: ayda 100 tapşırıq, 2 addımlı Zap. Professional: illik ödənişlə ayda $19,99-dan, 750 tapşırıq, çox addım və webhook. Team: ayda $69-dan.

## İlk Zap

1. [zapier.com](https://zapier.com) → **Create → Zaps**.
2. **Trigger:** Google Forms → *New Form Response* → hesabı qoşun, formanı seçin, test edin.
3. **Action:** Gmail → *Send Email* → «To» sahəsinə formadakı e-poçtu qoyun.
4. Test edin → **Publish**.

## Reseptlər

| # | Nə edir | Trigger | Addımlar | Tapşırıq |
| --- | --- | --- | --- | --- |
| 1 | Reklamdan gələn müştəri itməsin | Facebook Lead Ads: *New Lead* | Google Sheets → e-poçt cavabı → komandaya mesaj | 3 |
| 2 | Görüşə hazırlıq | Google Calendar: *Event Start* (30 dəq əvvəl) | AI: qonaq haqqında qeydlərin xülasəsi → özünüzə mesaj | 2 |
| 3 | Fakturalar bir qovluqda | Gmail: *New Attachment* (etiket: faktura) | Google Drive: *Upload File* → Sheets | 2 |
| 4 | Bloqdan sosial şəbəkəyə | RSS: *New Item* | AI: 3 variant mətn → Buffer: qaralama | 2 |
| 5 | Mənfi rəyə tez cavab | Google Business Profile: *New Review* | Filter: ulduz ≤ 3 → AI: cavab qaralaması → menecerə | 2 |
| 6 | Öz saytınızdan Zapier-ə | Webhooks: *Catch Hook* | istənilən | 1+ |

Filter və Formatter addımları adətən tapşırıq sayılmır: onları əvvələ qoyun ki, lazımsız işlər başlamasın.

### 6-cı resept üçün kod

```ts
// Call it from your server, not the browser: anyone who sees the address can use it
await fetch(process.env.ZAPIER_HOOK_URL!, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ event: "order_paid", order_id: order.id, amount: order.total }),   // no personal data you do not need
});
```

## AI agentdən istifadə

**Zapier MCP** Claude, ChatGPT və Cursor kimi alətlərə minlərlə proqramda iş görmək imkanı verir. Yalnız lazım olan əməliyyatları açın: "Gmail: qaralama yarat" bəli, "Gmail: göndər" yalnız təsdiqlə.

## Nə vaxt Zapier-dən keçməli?

Aylıq hesab $50-ı keçəndə və ya axında dövrə, mürəkkəb şərt və çox məlumat olanda [n8n](n8n.md)-ə baxın. Keçid qaydası: axınları bir-bir köçürün, bir həftə ikisini yanaşı işlədin, amma mesajı yalnız biri göndərsin.

- ▶ [Zapier AI Tutorial for Beginners: Automation Made Simple 🟧](https://www.youtube.com/watch?v=JtdUgJGI_Oo) — Kevin Stratvert, 19:43 (EN)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
