**Azərbaycanca** · [English](../../en/03-ai-systems/prompt-engineering.md) · [Русский](../../ru/03-ai-systems/prompt-engineering.md)

# Prompt yazmaq (Prompt engineering)

> Modelə nə istədiyinizi, hansı faktlarla və hansı formada istədiyinizi aydın yazmaq.

## Sadə izah

Yeni işçiyə "müştərilərlə məşğul ol" demirsiniz. Məqsədi, qaydaları, iki yaxşı nümunəni və hara yazacağını göstərirsiniz. Prompt birinci iş günü üçün təlimatdır.

## Necə işləyir

1. **Məqsəd:** nəticə nə üçündür?
2. **Faktlar:** modelin bilmədiyi məlumat.
3. **Qaydalar:** az, konkret, səbəbi ilə.
4. **Nümunələr:** 2–3 yaxşı cavab uzun izahdan güclüdür.
5. **Format:** uzunluq, dil, sahələr.
6. Sonra real nümunələrdə sınayın və yalnız bir şeyi dəyişin.

### Kod nümunəsi

```text
ROLE      You answer customers of an online shoe shop.
GOAL      Decide if the message is about delivery, size, refund or other, then draft a reply.
CONTEXT   Refunds are possible for 14 days. Delivery in Baku takes 1 day, regions 2-4 days.
RULES     Use only the facts above. If something is missing, ask one question.
          Never promise a discount.
EXAMPLE   "Where is my order 5512?" -> delivery -> "Your order left today and arrives tomorrow."
FORMAT    category on line 1, reply in the customer's language, at most 60 words.
MESSAGE   """{{customer_message}}"""
```

## Real ssenari

"Məhsul təsviri yaz" promptu hər dəfə fərqli, reklam dolu mətn verir. Məqsəd (alıcı ölçü barədə əmin olsun), 3 fakt, 1 nümunə və "60 sözdən az" əlavə olunur. 200 məhsulun təsviri bir axşama, demək olar ki, düzəlişsiz hazır olur.

## Nə vaxt lazımdır

- **Lazımdır:** eyni işi dəfələrlə etdirirsiniz
- **Hələ lazım deyil:** birdəfəlik sual: adi dildə soruşun.

## AI burada nəyi səhv edir

- Prompta BÖYÜK HƏRFLƏRLƏ "HƏMİŞƏ", "ƏSLA" doldurur: yeni modellərdə bu, çox vaxt zərərlidir.
- Nümunə qaydaya ziddir, model isə nümunəni təkrarlayır.
- İstifadəçi mətnini təlimatla qarışdırır.

## Yoxlama siyahısı

- [ ] Prompt faylda saxlanır və versiyası var
- [ ] Ən azı 20 real nümunədə sınanıb
- [ ] İstifadəçi mətni ayrıca işarələnib

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Prompt engineering" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the prompts in my project and mark missing goals, vague words, contradicting rules, examples that do not match the rules and user text mixed with instructions
2. PLAN (wait for my approval): rewrite the weakest one with goal, facts, rules, two or three examples and a format
3. TEST: run old and new versions on 20 real inputs, including five hard ones, and show the results side by side

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Google's 9 Hour AI Prompt Engineering Course In 20 Minutes](https://www.youtube.com/watch?v=p09yRj47kNM) — Tina Huang, 20:17 (EN)
- ▶ [16 методов Промпт Инжиниринга с нуля до PRO](https://www.youtube.com/watch?v=38AKndMnwYE) — Cg_Stas | Нейросети с Головой, 20:39 (RU)

**Əlaqəli mövzular:** [Kontekst mühəndisliyi](context-engineering.md) · [Strukturlu cavab](structured-output.md) · [Evals (AI yoxlaması)](evals.md)

---

← [Tokenlər və kontekst](tokens-and-context.md) · [AI sistemləri](README.md) · [Kontekst mühəndisliyi](context-engineering.md) →
