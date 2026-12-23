**Azərbaycanca** · [English](../../en/06-ai-coding-tools/pro-practices.md) · [Русский](../../ru/06-ai-coding-tools/pro-practices.md)

# Peşəkarlar AI ilə necə işləyir

> 12 vərdiş. Hər biri bir problemi həll edir və bu gün başlana bilər.

![AI ilə iş dövrəsi](../../assets/agent-loop.az.svg)

## Bir işin yolu

```mermaid
flowchart LR
  A[Araşdır] --> B[Planla] --> C[Kiçik addım yaz] --> D[Yoxla] --> E[Oxu və qəbul et]
  D -->|səhv| C
  E --> F[Commit]
```

| # | Vərdiş | Niyə |
| --- | --- | --- |
| 1 | **Əvvəl araşdırma, sonra kod.** "Heç nə dəyişmə, əvvəl oxu və izah et." | AI layihəni bilmədən yazanda eyni şeyi ikinci dəfə qurur. |
| 2 | **Planı təsdiqlə.** Üç fayldan çox dəyişəcəksə, plan istə. | Planda səhvi düzəltmək 1 dəqiqə, kodda 1 saatdır. |
| 3 | **Yoxlama yolunu ver.** Test, skrinşot və ya gözlənilən nəticə. | Agent özünü yoxlaya bilirsə, səhvləri özü tapır. |
| 4 | **Kiçik addım, tez-tez commit.** | Geri qayıtmaq bir əmrdir. |
| 5 | **Hər iş üçün təzə sessiya.** | Köhnə söhbət token yeyir və yanlış istiqamətə çəkir. |
| 6 | **İki uğursuz cəhddən sonra dayan.** Söhbəti təmizlə, tapşırığı yenidən yaz. | Üçüncü cəhd eyni səhv fərziyyənin üstündə qurulur. |
| 7 | **Qaydaları faylda saxla:** `AGENTS.md`. | Eyni düzəlişi ikinci dəfə yazmazsınız. |
| 8 | **Təkrarı skill et.** Üç dəfə etdiyin işi fayla yaz. | Bilik söhbətdə itmir. |
| 9 | **Təzə gözlə yoxla.** Yeni sessiya və ya başqa model diff-i oxusun. | Yazan model öz səhvinə inanır. |
| 10 | **İcazələri məhdudlaşdır.** Canlı baza, sirlər və silmə bağlı olsun. | Agent səhv edəcək. Sual nə qədər zərər verə biləcəyidir. |
| 11 | **Anlamadığın kodu qəbul etmə.** "Bu faylı mənə 5 cümlə ilə izah et." | Gecə saat 3-də xətanı siz düzəldəcəksiniz. |
| 12 | **Paralel işlə, amma ayrı qovluqda:** `git worktree`. | İki agent bir faylı pozmur. |

## Yaxşı tapşırıq necə yazılır

| Zəif | Güclü |
| --- | --- |
| "Login-i düzəlt" | "Sessiya bitəndə istifadəçi ağ səhifə görür. `src/auth/` qovluğuna bax. Əvvəl xətanı göstərən test yaz, sonra düzəlt. Yeni paket əlavə etmə." |
| "Gözəl dizayn et" | "Əlavə etdiyim şəkildəki kimi. `DESIGN.md`-dəki rənglər. Hazır olanda 375 və 1280 piksel eni üçün skrinşot çək və fərqləri siyahı et." |
| "Sürətləndir" | "`/orders` səhifəsi 4 saniyə açılır. Əvvəl ölç və ən yavaş 3 yeri göstər. Yalnız birincini düzəlt, yenidən ölç." |

## Diff-i oxuyanda baxın

- [ ] Tapşırıqda olmayan fayl dəyişibmi?
- [ ] Xəta gizlədilibmi: boş `catch`, silinmiş test, `any`?
- [ ] Yeni paket varsa, o, mövcuddur və hələ yenilənir?
- [ ] İcazə serverdə yoxlanılır?
- [ ] Açar və ya parol düşübmü?

## Mənbələr

- [Claude Code best practices](https://code.claude.com/docs/en/best-practices) · [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- [humanlayer/12-factor-agents](https://github.com/humanlayer/12-factor-agents) · [obra/superpowers](https://github.com/obra/superpowers) · [agents.md](https://agents.md)

- ▶ [Claude Code - Full Tutorial for Beginners](https://www.youtube.com/watch?v=ntDIxaeo3Wg) — Tech With Tim, 35:49 (EN)
- ▶ [Full Course: Spec-Driven Development with Coding Agents](https://www.youtube.com/watch?v=hy8UstR2NEg) — DeepLearningAI, 1:01:34 (EN)
- ▶ [Context Engineering for AI Agents: 4 Failure Modes to Avoid](https://www.youtube.com/watch?v=BwXremQ-i6I) — IBM Technology, 10:21 (EN)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
