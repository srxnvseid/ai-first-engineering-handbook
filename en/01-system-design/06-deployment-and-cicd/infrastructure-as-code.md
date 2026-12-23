[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/infrastructure-as-code.md) · **English** · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/infrastructure-as-code.md)

# Infrastructure as code

> Creating servers, databases, domains and permissions from files in a repo, not by clicking in a dashboard.

## In plain words

Grandma's pilaf is great, but the recipe exists only in her head. Write it down and anyone can cook the same pilaf in any kitchen.

## How it works

1. A file describes the state you want.
2. The tool shows the difference: "1 database will be created, 2 rules will change".
3. After approval the change is made.
4. Terraform/OpenTofu, Pulumi, SST and `wrangler` files do this.

## Real scenario

One person built a cloud account by hand over 2 years, then leaves. When a new environment is needed nobody knows which of the 40 settings matter and it takes 3 weeks. With files: a day.

## When you need it

- **You need it:** you have several environments or several people
- **Not yet:** one project on Vercel and Supabase: `vercel.json` and migration files are enough.

## What AI gets wrong here

- It creates things from files and then advises changing them in the dashboard, so the two drift apart.
- It writes keys into the files.
- It suggests applying without reading the plan, which sometimes means deleting and recreating the database.

## Checklist

- [ ] Changes go through pull requests
- [ ] The plan is read and approved
- [ ] Databases are protected from deletion

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Infrastructure as code" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list resources made by hand in dashboards and compare them with files in the repo
2. PLAN (wait for my approval): choose the tool, what to import first, where state lives and who may apply
3. TEST: create a copy of the environment from code in an empty account and list everything that was missing

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What is Infrastructure as Code?](https://www.youtube.com/watch?v=zWw2wuiKd5o) — IBM Technology, 8:51 (EN)

**Related topics:** [Terraform](terraform.md) · [CI/CD](ci-cd.md) · [Disaster recovery](../02-reliability-and-resilience/disaster-recovery.md) · [IAM](../08-security/iam.md)

---

← [Rollbacks](rollbacks.md) · [Deployment and CI/CD](README.md) · [Terraform](terraform.md) →
