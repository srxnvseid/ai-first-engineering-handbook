[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/terraform.md) · **English** · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/terraform.md)

# Terraform

> A tool that describes the cloud in files and builds it with `plan` and `apply`.

## In plain words

An architect draws the plan. The builder first says: "I will take down this wall and put a door here" (`plan`). They start only after you agree (`apply`).

## How it works

1. Resources are written in `.tf` files.
2. `terraform plan` shows what will be created (+), changed (~) and deleted (−).
3. `terraform apply` does it.
4. The real state is kept in a `state` file, which must be shared, locked and secret. OpenTofu is a compatible open-source option.

### Code example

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

## Real scenario

AI changes the database name in the file. The plan shows `-/+ replace`: the database will be deleted and created empty. Whoever types `-auto-approve` without reading loses all data. `prevent_destroy` refuses it.

## When you need it

- **You need it:** you have several resources on AWS, Google Cloud or Cloudflare and a team
- **Not yet:** a simple project across a few dashboards.

## What AI gets wrong here

- It suggests `-auto-approve`.
- It commits the `state` file, which can hold passwords in plain text.
- It leaves out the provider version.

## Checklist

- [ ] State is remote and locked
- [ ] `replace` and `destroy` lines are always read
- [ ] Resources with data have `prevent_destroy`

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Terraform" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check state storage, locking, provider versions, secrets in state and resources that a plan would replace
2. PLAN (wait for my approval): propose modules only where repeated, prevent_destroy on data and a plan step in CI
3. TEST: run plan on an unchanged project and expect "no changes", then review one real change line by line

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Terraform explained in 15 mins – Terraform Tutorial for Beginners](https://www.youtube.com/watch?v=l5k1ai_GBDE) — TechWorld with Nana, 18:15 (EN)

**Related topics:** [Infrastructure as code](infrastructure-as-code.md) · [Secrets management](../08-security/secrets-management.md) · [Rollbacks](rollbacks.md)

---

← [Infrastructure as code](infrastructure-as-code.md) · [Deployment and CI/CD](README.md) · [Helm charts](helm-charts.md) →
