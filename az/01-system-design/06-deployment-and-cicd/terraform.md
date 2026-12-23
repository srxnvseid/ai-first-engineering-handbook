**Azərbaycanca** · [English](../../../en/01-system-design/06-deployment-and-cicd/terraform.md) · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/terraform.md)

# Terraform

> Buludu fayllarla təsvir edib `plan` və `apply` əmrləri ilə quran alət.

## Sadə izah

Memar çertyoj çəkir. Usta əvvəl deyir: "bu divarı sökəcəyəm, bu qapını qoyacağam" (`plan`). Siz razılaşandan sonra işə başlayır (`apply`).

## Necə işləyir

1. `.tf` faylında resurslar yazılır.
2. `terraform plan` nəyin yaranacağını (+), dəyişəcəyini (~) və silinəcəyini (−) göstərir.
3. `terraform apply` onu edir.
4. Real vəziyyət `state` faylında saxlanır: o, ortaq, kilidli və gizli yerdə olmalıdır. OpenTofu açıq mənbəli uyğun variantdır.

### Kod nümunəsi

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

## Real ssenari

AI bazanın adını faylda dəyişir. Plan `-/+ replace` göstərir, yəni baza silinib boş yaradılacaq. Kim planı oxumadan `-auto-approve` yazırsa, bütün məlumatı itirir. `prevent_destroy` bunu rədd edir.

## Nə vaxt lazımdır

- **Lazımdır:** AWS, Google Cloud, Cloudflare-də bir neçə resurs və komanda var
- **Hələ lazım deyil:** bir neçə xidmət panelində sadə layihə.

## AI burada nəyi səhv edir

- `-auto-approve` istifadə etməyi təklif edir.
- `state` faylını repo-ya qoyur: orada parollar açıq yazılı ola bilər.
- Provayder versiyasını yazmır.

## Yoxlama siyahısı

- [ ] State uzaqda və kiliddədir
- [ ] `replace` və `destroy` sətirləri mütləq oxunur
- [ ] Məlumat saxlayan resurslarda `prevent_destroy` var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Terraform" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check state storage, locking, provider versions, secrets in state and resources that a plan would replace
2. PLAN (wait for my approval): propose modules only where repeated, prevent_destroy on data and a plan step in CI
3. TEST: run plan on an unchanged project and expect "no changes", then review one real change line by line

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Terraform explained in 15 mins – Terraform Tutorial for Beginners](https://www.youtube.com/watch?v=l5k1ai_GBDE) — TechWorld with Nana, 18:15 (EN)
- ▶ [Что такое Terraform?](https://www.youtube.com/watch?v=ph4iNA0Uuko) — Merion Academy, 6:43 (RU)

**Əlaqəli mövzular:** [Kod kimi infrastruktur](infrastructure-as-code.md) · [Açarların idarəsi](../08-security/secrets-management.md) · [Geri qaytarma](rollbacks.md)

---

← [Kod kimi infrastruktur](infrastructure-as-code.md) · [Yerləşdirmə və CI/CD](README.md) · [Helm paketləri](helm-charts.md) →
