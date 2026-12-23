**Azərbaycanca** · [English](../../../en/01-system-design/06-deployment-and-cicd/infrastructure-as-code.md) · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/infrastructure-as-code.md)

# Kod kimi infrastruktur (Infrastructure as code)

> Server, baza, domen və icazələri paneldə kliklə yox, repo-dakı fayllarla yaratmaq.

## Sadə izah

Nənənin plovu dadlıdır, amma resept yalnız onun yadındadır. Resepti yazsanız, istənilən mətbəxdə eyni plovu bişirmək olar.

## Necə işləyir

1. Fayl istədiyiniz vəziyyəti təsvir edir.
2. Alət fərqi göstərir: "1 baza yaranacaq, 2 qayda dəyişəcək".
3. Təsdiqdən sonra dəyişiklik edilir.
4. Terraform/OpenTofu, Pulumi, SST və `wrangler` faylları bu işi görür.

## Real ssenari

Bulud hesabını 2 il bir nəfər əl ilə qurub. O gedir. Yeni mühit lazım olanda heç kim 40 parametrin hansının vacib olduğunu bilmir və iş 3 həftə çəkir. Fayllar olsaydı, bir gün.

## Nə vaxt lazımdır

- **Lazımdır:** bir neçə mühit və ya bir neçə nəfər var
- **Hələ lazım deyil:** Vercel və Supabase-də bir layihə: `vercel.json` və miqrasiya faylları kifayətdir.

## AI burada nəyi səhv edir

- Faylla yaradır, sonra paneldən dəyişməyi məsləhət görür: ikisi uyğunsuz qalır (drift).
- Açarları faylın içinə yazır.
- Planı oxumadan tətbiq etməyi təklif edir: bəzən bu, bazanın silinib yenidən yaradılması deməkdir.

## Yoxlama siyahısı

- [ ] Dəyişikliklər pull request ilə olur
- [ ] Plan oxunub təsdiqlənir
- [ ] Bazaların silinmədən qorunması açıqdır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Infrastructure as code" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list resources made by hand in dashboards and compare them with files in the repo
2. PLAN (wait for my approval): choose the tool, what to import first, where state lives and who may apply
3. TEST: create a copy of the environment from code in an empty account and list everything that was missing

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What is Infrastructure as Code?](https://www.youtube.com/watch?v=zWw2wuiKd5o) — IBM Technology, 8:51 (EN)
- ▶ [Что такое GitOps и Infrastructure as Code](https://www.youtube.com/watch?v=UtthkktV_ck) — Yuriy Semyenkov, 10:50 (RU)

**Əlaqəli mövzular:** [Terraform](terraform.md) · [CI/CD](ci-cd.md) · [Fəlakətdən bərpa](../02-reliability-and-resilience/disaster-recovery.md) · [İcazələrin idarəsi (IAM)](../08-security/iam.md)

---

← [Geri qaytarma](rollbacks.md) · [Yerləşdirmə və CI/CD](README.md) · [Terraform](terraform.md) →
