**Azərbaycanca** · [English](../../en/00-start-here/train-your-ai.md) · [Русский](../../ru/00-start-here/train-your-ai.md)

# AI-ı bu kitabla öyrədin

> 6 səviyyə: bir dərsi yapışdırmaqdan öz bilik bazanıza qədər. Çoxlarına ilk üçü kifayətdir.

## "Öyrətmək" nə deməkdir?

Siz modelin özünü dəyişmirsiniz. Ona işə başlamazdan əvvəl oxuyacağı **doğru material** verirsiniz. Yeni işçiyə bənzəyir: beynini dəyişmirsiniz, qaydalar kitabını və keçmiş qərarları göstərirsiniz. Modelin özünü dəyişmək ([fine-tuning](../03-ai-systems/fine-tuning.md)) baha və nadir hallarda lazımdır.

![Kontekst pəncərəsi](../../assets/context-window.az.svg)

## Səviyyə 1. Bir dərsi yapışdırın (2 dəqiqə)

Dərsin mətnini və ya faylını ChatGPT, Claude və ya Gemini-yə verin:

```text
Read the attached lesson. Use it as the standard, not your general knowledge.
Compare my code below with its checklist. For each item answer: yes, no or cannot tell, with the line that proves it.
Then name the one fix with the biggest effect. Change nothing yet. Reply in Azerbaijani.
```

## Səviyyə 2. Layihəyə bağlayın (10 dəqiqə)

Kitabı layihələrinizin yanına köçürün və layihənin `AGENTS.md` faylına bunu əlavə edin. Agent bütün kitabı oxumur, yalnız lazım olan dərsi açır.

```markdown
## Engineering handbook
Folder: ../ai-first-engineering-handbook/az/
Before you design or review one of these, read the matching lesson and follow its checklist:
- payments, webhooks, retries: 01-system-design/02-reliability-and-resilience/idempotency.md
- login, roles, secrets: 01-system-design/08-security/
- slow pages, queries: 01-system-design/05-databases-and-data/database-indexing.md
- AI features: 03-ai-systems/ (start with structured-output.md and prompt-injection.md)
- choosing a paid service: 04-services/README.md, then confirm the price on the official page
Read at most 2 lessons per task. Say which lesson you used. If the code and the lesson disagree, tell me.
```

## Səviyyə 3. Dərsdən skill düzəldin (15 dəqiqə)

```text
Read az/01-system-design/08-security/README.md and the lessons it links to.
Create .agents/skills/security-check/SKILL.md for my stack: [stack].
Description: say when to use it (before launch, after changes to login, uploads, payments or roles).
Body: at most 60 lines, numbered steps, each with the command or file to look at in MY project and what a pass looks like.
Leave out anything you already know in general. End with the output format: a table with finding, file:line, severity, fix.
Then test it on this repository and show me what it found.
```

→ [Skill necə yazılır](../07-skills-and-workflows/write-a-skill.md)

## Səviyyə 4. Öyrənən köməkçi (20 dəqiqə)

Bir bölmənin bütün fayllarını [Gemini Notebook](https://notebooklm.google.com) (əvvəlki NotebookLM) və ya Claude/ChatGPT Project-ə yükləyin. Podkast, test və müsahibə sualları istəyin.

```text
You are my teacher. Use only the uploaded lessons. Ask me one question at a time, from easy to hard.
After my answer: say what was right, what was missing, and quote the lesson name. Do not give the answer before I try.
After 10 questions list my 3 weakest topics and give me one small exercise for each.
```

## Səviyyə 5. Öz qeydlərinizlə birləşdirin

[AI yaddaşı](../08-ai-vault/README.md) qurun: kitab ümumi biliyi, vault isə sizin layihələrinizi və qərarlarınızı saxlayır. Dərsdən öyrəndiyinizi öz sözlərinizlə yazın: "Bizdə idempotentlik `payments` cədvəlində `event_id` unikal indeksi ilə həll olunub".

## Səviyyə 6. Komanda üçün axtarış (RAG)

Sənədlər minlərlə olanda və çox adam sual verəndə [RAG](../03-ai-systems/rag.md) qurun. Bu kitabın özü üçün lazım deyil: fayl adları və bölmə səhifələri kifayət edir.

## Öyrəndiyini yoxlayın

Eyni sualı kitabla və kitabsız verin. Fərq yoxdursa, material boşuna yer tutur.

| Sınaq sualı | Yaxşı cavabda olmalıdır |
| --- | --- |
| "Ödəniş webhook-unu yaz" | imza yoxlaması, `event_id` ilə təkrarın qarşısı, tez 200 cavabı |
| "Şəkil yükləməni əlavə et" | ölçü və tip limiti, imzalı link, ayrıca saxlama |
| "Söhbət botu qur" | istifadəçi limiti, aylıq xərc hesabı, inyeksiyadan qorunma |

## Ən yaxşı 7 qayda

1. Az, amma dəqiq material: 2 dərs 20 dərsdən yaxşıdır.
2. Nümunə göstərin: bir yaxşı və bir pis kod.
3. Səbəbi yazın, yalnız qaydanı yox.
4. Mənbə göstərməyi və "bilmirəm" deməyi tələb edin.
5. Hər səhvdən sonra bir qayda əlavə edin, köhnəni silin.
6. Qiymət və versiyaları həmişə rəsmi səhifədən yoxladın.
7. Sirr və şəxsi məlumatı heç vaxt materiala qoymayın.

- ▶ [Context Engineering for AI Agents: 4 Failure Modes to Avoid](https://www.youtube.com/watch?v=BwXremQ-i6I) — IBM Technology, 10:21 (EN)
- ▶ [How AI agents & Claude skills work (Clearly Explained)](https://www.youtube.com/watch?v=S_oN3vlzpMw) — Greg Isenberg, 35:26 (EN)
- ▶ [7 Скиллов для Claude — настолько мощных, что кажутся «НЕЧЕСТНЫМИ» (Они Взорвут Вашу Продуктивность)](https://www.youtube.com/watch?v=3pOIOcYMt6o) — Артём Воронков, 8:43 (RU)
- ▶ [What is Retrieval-Augmented Generation (RAG)?](https://www.youtube.com/watch?v=T-D1OfcDW1M) — IBM Technology, 6:36 (EN)
- ▶ [RAG – ВСЁ, что тебе нужно знать (+ 11 Продвинутых стратегий)](https://www.youtube.com/watch?v=JkoMVJNBVC0) — Владилен Минин, 32:52 (RU)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
