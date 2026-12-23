**Azərbaycanca** · [English](../../en/08-ai-vault/README.md) · [Русский](../../ru/08-ai-vault/README.md)

# AI yaddaşı: bütün modellər üçün bir vault

> Claude, ChatGPT, Gemini, Cursor sizi hər dəfə yenidən tanımasın. Bir qovluq hamısına kim olduğunuzu, necə işlədiyinizi və harada qaldığınızı deyir.

![Vault necə işləyir](../../assets/vault-flow.az.svg)

**Bu bölmədə:** [Hazır şablonlar](templates.md) · [Alətləri qoşmaq](connect-tools.md)

## Niyə fayllar?

Hər AI alətinin öz yaddaşı var, amma onlar bir-birini görmür və siz içində nə yazıldığını idarə etmirsiniz. Adi Markdown qovluğu isə sizindir: istənilən model oxuyur, git ilə versiyası saxlanır, sabah başqa alətə keçəndə heç nə itmir. Buna **vault** deyilir. Ən rahat redaktoru pulsuz [Obsidian](https://obsidian.md)-dır.

## Quruluş

```text
my-vault/
├─ AGENTS.md              AI bunu həmişə oxuyur: kiməm, necə işləyək (qısa)
├─ 00-Inbox/              işlənməmiş fikirlər
├─ 10-Now/
│  ├─ last-session.md     sonuncu dəfə nə etdik
│  ├─ progress.md         yarımçıq işlər və növbəti addım
│  └─ daily/              gündəlik, hər günə bir fayl
├─ 20-Projects/
│  └─ salon-app/          məqsəd, stack, qərarlar, dəyişikliklər
├─ 30-Knowledge/          layihədən asılı olmayan biliklər
├─ 40-Me/                 üslub, üstünlüklər, bacarıqlar
├─ skills/                təkrarlanan işlər (SKILL.md)
└─ templates/
```

## 30 dəqiqəyə qurun

1. [Obsidian](https://obsidian.md)-ı quraşdırın və boş vault yaradın.
2. Yuxarıdakı qovluqları yaradın. Hamısı birdən lazım deyil: `AGENTS.md`, `10-Now` və bir layihə ilə başlayın.
3. Aşağıdakı müsahibə promptu ilə `AGENTS.md`-ni AI-a yazdırın.
4. Alətləri [bu qovluğa qoşun](connect-tools.md).
5. Şəxsi (private) git repo açın: hər günün sonunda bir commit.

### Müsahibə promptu

```text
You will write my AGENTS.md, the file every AI tool reads before working with me.
Interview me one question at a time, at most 12 questions: my work, languages, experience level,
how I like answers, what annoys me, tools I use, what you may do without asking and what you must never do.
Then write the file: at most 80 lines, only rules that change behaviour, each with a short reason.
Leave out passwords, document numbers, addresses, health and family details even if I mention them.
Show the file and wait for my corrections. Speak Azerbaijani with me, write the file in English.
```

## Gündəlik ritm

| Vaxt | Yazın |
| --- | --- |
| Başlayanda | "`10-Now` qovluğunu oxu. Harada qalmışıq və növbəti addım nədir?" |
| Qərar verəndə | "Bu qərarı layihənin `decisions` faylına yaz: nə, niyə, nədən imtina etdik." |
| Səni düzəldəndə | "Bunu ümumi qaydaya çevir və mənə göstər. Təsdiq etsəm, `AGENTS.md`-ə əlavə et." |
| Bitirəndə | "`last-session.md` və `progress.md`-ni yenilə ki, başqa AI davam edə bilsin." |
| Ayda bir | "Vault-da köhnə, ziddiyyətli və təkrar qeydləri tap. Siyahı ver, heç nəyi silmə." |

## Yaxşı qeydin qaydaları

- **Bir qeyd, bir mövzu.** Ad mövzunu tam desin: "Niyə Redis işlətmirik".
- **İlk iki cümlə** xülasədir: AI davamını oxuyub-oxumamağı ondan bilir.
- **Bu günü təsvir edin.** Köhnəlmiş hissəni düzəldin, altına "yeniləmə" yazmayın.
- **Keçid verin:** `[[salon-app]]`. AI əlaqəli qeydləri belə tapır.
- **Səbəbi yazın.** "X işlətmirik" yox, "X işlətmirik, çünki…".

## Vault-a yazılmır

> Parol, API açarı, kart və sənəd nömrəsi, müştərilərin şəxsi məlumatı, başqasının sirri. Vault-u oxuyan hər alət bu mətni model təminatçısına göndərir. Sirlər parol menecerində qalsın, qeyddə yalnız adı yazılsın: "Resend açarı: parol menecerində".

## İşlədiyini necə bilim?

Üç fərqli AI alətində təzə söhbət açın və eyni sualı verin: "Mən kiməm, indi hansı layihədə işləyirəm və növbəti addım nədir?" Üç cavab eynidirsə, vault hazırdır.

- ▶ [How To Build The ULTIMATE AI Second Brain (Obsidian + Claude Code)](https://www.youtube.com/watch?v=4l8MXYUqGaA) — KJ Rainey, 58:33 (EN)
- ▶ [Claude Code + Obsidian – Мой ИИ-рабочий стек 2026](https://www.youtube.com/watch?v=YgX23uWEuOc) — Продуктивный Совет, 18:34 (RU)
- ▶ [The Four Types of Memory Every AI Agent Needs](https://www.youtube.com/watch?v=BacJ6sEhqMo) — IBM Technology, 10:41 (EN)

---

[Əsas səhifə](../../README.md)
