**Azərbaycanca** · [English](../../en/07-skills-and-workflows/write-a-skill.md) · [Русский](../../ru/07-skills-and-workflows/write-a-skill.md)

# Öz skill-inizi yazın

> Üç dəfə eyni izahı yazmısınızsa, onu fayla çevirmək vaxtıdır.

## Quruluş

```text
.agents/skills/price-check/       (Claude Code üçün: .claude/skills/price-check/)
├─ SKILL.md            ad, izah, addımlar
├─ references/         uzun məlumat, yalnız lazım olanda oxunur
└─ scripts/            hər dəfə eyni işləməli olan hissə
```

## Nümunə

```markdown
---
name: price-check
description: Checks the current price and free limits of a cloud service on its official page. Use when the user
  asks what a service costs, compares services, or adds a new paid dependency.
---

# Price check

1. Open the official pricing page. Never use memory or a blog post.
2. Record: free limit, first paid plan (month and year), what is billed by usage, the date you looked.
3. Calculate the monthly cost for the user's numbers. If they gave none, ask for users per month.
4. Check the last release of the service's SDK and whether a shutdown was announced.

## Output
One table row per service, then one sentence of advice. Mark anything you could not confirm.

## Common mistakes
- Yearly price shown as monthly. Look for "billed annually".
- "Unlimited" with a fair use limit in the small print.
```

## Yaxşı skill-in 6 qaydası

1. **İzah ən vacib sətirdir.** Nə etdiyini və **nə vaxt** işlədilməli olduğunu yazın: agent yalnız ona baxıb seçir.
2. Modelin onsuz da bildiyini yazmayın. Yalnız sizin qaydanız, yolunuz, tələniz.
3. 500 sətirdən qısa saxlayın, uzun məlumatı `references/` qovluğuna çıxarın.
4. Səbəbi yazın: "...çünki köhnə müştərilər hələ v1 işlədir".
5. Dəqiq iş üçün skript, mühakimə üçün mətn.
6. Sirr, şəxsi yol və müştəri məlumatı yazmayın: fayl paylaşıla bilər.

## Sınayın

- [ ] Skill-in adını çəkmədən 5 real sual verin: uyğun olanda işə düşürmü?
- [ ] Uyğun olmayan 5 sual verin: susurmu?
- [ ] Skill ilə və onsuz nəticəni müqayisə edin. Fərq yoxdursa, silin.

Bu kitabdakı hər dərsin yoxlama siyahısından skill düzəltmək olar: [AI-ı öyrədin](../00-start-here/train-your-ai.md).

- ▶ [How AI agents & Claude skills work (Clearly Explained)](https://www.youtube.com/watch?v=S_oN3vlzpMw) — Greg Isenberg, 35:26 (EN)
- ▶ [7 Скиллов для Claude — настолько мощных, что кажутся «НЕЧЕСТНЫМИ» (Они Взорвут Вашу Продуктивность)](https://www.youtube.com/watch?v=3pOIOcYMt6o) — Артём Воронков, 8:43 (RU)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
