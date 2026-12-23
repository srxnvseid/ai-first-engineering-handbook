**Azərbaycanca** · [English](../../../en/01-system-design/10-cost-and-serverless/cost-optimization.md) · [Русский](../../../ru/01-system-design/10-cost-and-serverless/cost-optimization.md)

# Xərcin azaldılması (Cost optimization)

> Eyni işi daha az pula, keyfiyyəti itirmədən görmək.

## Sadə izah

Evdə su hesabı böyüyüb. Əvvəl damcılayan kranı tapırsınız, sonra duşu qısaldırsınız. Ölçmədən qənaət etmək kranı görməməkdir.

## Necə işləyir

1. **Bax:** fakturada ən böyük 5 sətri tap.
2. **Söndür:** istifadə olunmayan bazalar, köhnə sınaq mühitləri, disklər.
3. **Kiçilt:** 10% dolu server, böyük şəkil, hər sorğuda uzun AI promptu.
4. **Dəyiş:** daimi yükə illik plan, trafik çoxdursa, çıxış pulsuz olan yaddaş (R2).

## Real ssenari

Kiçik AI tətbiqi ayda 640 dollar xərcləyir. Faktura göstərir: 410 dollar model, çünki hər suala 12 səhifəlik təlimat göndərilir. Prompt keşi və sadə suallara kiçik model xərci 640-dan 190-a endirir. Heç kim fərq hiss etmir.

## Nə vaxt lazımdır

- **Lazımdır:** hesab ayda 50 dollardan çoxdur və ya sürətlə artır
- **Hələ lazım deyil:** hələ pulsuz planlardasınız: yalnız limit bildirişi qoyun.

## AI burada nəyi səhv edir

- 5 dollar qənaət üçün iki həftəlik köçürmə təklif edir.
- Yalnız serverə baxır, trafik, log və AI tokenlərini görmür.
- Köhnə qiymətləri yaddaşdan yazır: rəsmi səhifəni yoxlatdırın.

## Yoxlama siyahısı

- [ ] Hər pullu xidmətdə limit və ya bildiriş var
- [ ] Bir istifadəçinin aylıq dəyəri bilinir
- [ ] Fakturaya ayda bir baxılır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Cost optimization" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the last three invoices and list the five largest lines, what drives each one, unused resources and services with no spending cap
2. PLAN (wait for my approval): propose savings ordered by money saved per hour of work, and the risk of each
3. TEST: apply one saving, then compare cost and speed for a week before and after

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Cloud Cost Optimization Strategy Explained – FinOps](https://www.youtube.com/watch?v=B3kC9gBqO88) — Abhishek.Veeramalla, 17:29 (EN)
- ▶ [Как на практике оптимизировать расходы на облако с помощью FinOps / Вячеслав Бессонов (Hilbert Team)](https://www.youtube.com/watch?v=Amfy0nWsTf0) — HighLoad Channel, 45:08 (RU)

**Əlaqəli mövzular:** [Prompt keşi və AI xərci](../../03-ai-systems/prompt-caching-and-cost.md) · [Serverless limitləri](serverless-limits.md) · [Keşləmə](../01-traffic-and-scalability/caching.md) · [Gücün hesablanması](../../02-architecture/capacity-planning.md)

---

[Xərc və serverless](README.md) · [Soyuq başlanğıc](cold-starts.md) →
