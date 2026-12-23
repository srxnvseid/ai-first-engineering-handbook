[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/terraform.md) · [English](../../../en/01-system-design/06-deployment-and-cicd/terraform.md) · **Русский**

# Terraform

> Инструмент, который описывает облако в файлах и строит его командами `plan` и `apply`.

## Простыми словами

Архитектор рисует чертёж. Мастер сначала говорит: «Эту стену снесу, здесь поставлю дверь» (`plan`). И начинает только после вашего согласия (`apply`).

## Как это работает

1. Ресурсы пишутся в файлах `.tf`.
2. `terraform plan` показывает, что создастся (+), изменится (~) и удалится (−).
3. `terraform apply` это делает.
4. Реальное состояние хранится в файле `state`: он должен быть общим, с блокировкой и секретным. OpenTofu — совместимый открытый вариант.

### Пример кода

```hcl
terraform {
  required_providers {
    cloudflare = { source = "cloudflare/cloudflare", version = "~> 5.0" }
  }
  backend "s3" {}                      # shared, locked and encrypted state, not on a laptop
}

resource "cloudflare_r2_bucket" "uploads" {
  account_id = var.account_id
  name       = "uploads-prod"
  lifecycle { prevent_destroy = true } # refuse to delete by mistake
}
```

## Реальный сценарий

ИИ меняет в файле имя базы. План показывает `-/+ replace`: базу удалят и создадут пустой. Кто пишет `-auto-approve`, не читая, теряет все данные. `prevent_destroy` откажет.

## Когда это нужно

- **Нужно:** несколько ресурсов в AWS, Google Cloud, Cloudflare и команда
- **Пока не нужно:** простой проект в паре панелей.

## Где здесь ошибается ИИ

- Предлагает `-auto-approve`.
- Кладёт файл `state` в репозиторий, а там бывают пароли открытым текстом.
- Не указывает версию провайдера.

## Чек-лист

- [ ] State хранится удалённо и с блокировкой
- [ ] Строки `replace` и `destroy` всегда читают
- [ ] У ресурсов с данными есть `prevent_destroy`

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Terraform" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check state storage, locking, provider versions, secrets in state and resources that a plan would replace
2. PLAN (wait for my approval): propose modules only where repeated, prevent_destroy on data and a plan step in CI
3. TEST: run plan on an unchanged project and expect "no changes", then review one real change line by line

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Что такое Terraform?](https://www.youtube.com/watch?v=ph4iNA0Uuko) — Merion Academy, 6:43 (RU)
- ▶ [Terraform explained in 15 mins – Terraform Tutorial for Beginners](https://www.youtube.com/watch?v=l5k1ai_GBDE) — TechWorld with Nana, 18:15 (EN)

**Связанные темы:** [Инфраструктура как код](infrastructure-as-code.md) · [Управление секретами](../08-security/secrets-management.md) · [Откат](rollbacks.md)

---

← [Инфраструктура как код](infrastructure-as-code.md) · [Развёртывание и CI/CD](README.md) · [Helm-чарты](helm-charts.md) →
