[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/infrastructure-as-code.md) · [English](../../../en/01-system-design/06-deployment-and-cicd/infrastructure-as-code.md) · **Русский**

# Инфраструктура как код (Infrastructure as code)

> Создавать серверы, базы, домены и права из файлов в репозитории, а не кликами в панели.

## Простыми словами

Бабушкин плов прекрасен, но рецепт только у неё в голове. Запишите его, и такой плов приготовят на любой кухне.

## Как это работает

1. Файл описывает желаемое состояние.
2. Инструмент показывает разницу: «1 база будет создана, 2 правила изменятся».
3. После одобрения изменения применяются.
4. Это делают Terraform/OpenTofu, Pulumi, SST и файлы `wrangler`.

## Реальный сценарий

Один человек 2 года собирал облако вручную и ушёл. Нужна новая среда, но никто не знает, какие из 40 настроек важны, и работа идёт 3 недели. С файлами — день.

## Когда это нужно

- **Нужно:** несколько сред или несколько человек
- **Пока не нужно:** один проект на Vercel и Supabase: хватит `vercel.json` и файлов миграций.

## Где здесь ошибается ИИ

- Создаёт из файла, а менять советует в панели: они расходятся (drift).
- Пишет ключи в файлы.
- Предлагает применить, не читая план, а это иногда означает удалить и пересоздать базу.

## Чек-лист

- [ ] Изменения идут через pull request
- [ ] План читают и одобряют
- [ ] Базы защищены от удаления

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Infrastructure as code" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list resources made by hand in dashboards and compare them with files in the repo
2. PLAN (wait for my approval): choose the tool, what to import first, where state lives and who may apply
3. TEST: create a copy of the environment from code in an empty account and list everything that was missing

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Что такое GitOps и Infrastructure as Code](https://www.youtube.com/watch?v=UtthkktV_ck) — Yuriy Semyenkov, 10:50 (RU)
- ▶ [What is Infrastructure as Code?](https://www.youtube.com/watch?v=zWw2wuiKd5o) — IBM Technology, 8:51 (EN)

**Связанные темы:** [Terraform](terraform.md) · [CI/CD](ci-cd.md) · [Аварийное восстановление](../02-reliability-and-resilience/disaster-recovery.md) · [Управление доступом (IAM)](../08-security/iam.md)

---

← [Откат](rollbacks.md) · [Развёртывание и CI/CD](README.md) · [Terraform](terraform.md) →
