**Azərbaycanca** · [English](../../../en/01-system-design/06-deployment-and-cicd/kubernetes.md) · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/kubernetes.md)

# Kubernetes

> Çoxlu konteyneri avtomatik işlədən, bərpa edən və bölüşdürən sistem.

## Sadə izah

Böyük limanın dispetçeri kimi: hansı konteyner haraya qoyulacaq, hansı sınıb, neçəsi lazımdır. İki qayığınız varsa, dispetçerə ehtiyac yoxdur.

## Necə işləyir

1. Siz istədiyiniz vəziyyəti yazırsınız: "bu tətbiqdən 3 nüsxə".
2. Kubernetes real vəziyyəti ona uyğunlaşdırır: biri sönsə, yenisini açır.
3. **Pod** işləyən nüsxə, **Service** sabit ünvan, **Ingress** xaricdən girişdir.
4. Google GKE, AWS EKS və Azure AKS onu idarə olunan şəkildə verir.

```mermaid
flowchart TB
D[Deployment: 3] --> P1[Pod] & P2[Pod] & P3[Pod]
S[Service] --> P1 & P2 & P3
I[Ingress] --> S
```

## Real ssenari

2 nəfərlik startap 3 konteyneri üçün Kubernetes qurur. Ayda 150 dollar xərc, həftədə bir gün baxım. Eyni konteynerlər Cloud Run və ya Railway-də baxım olmadan, daha ucuz işləyir.

## Nə vaxt lazımdır

- **Lazımdır:** onlarla xidmət, bir neçə komanda, xüsusi tələblər var
- **Hələ lazım deyil:** 10-dan az xidmət: Cloud Run, Railway, Fly.io götürün.

## AI burada nəyi səhv edir

- Kiçik layihəyə Kubernetes təklif edir.
- Yaddaş limitini yazmır və bir pod bütün serveri boğur.
- `Secret` obyektini şifrəli sayır, halbuki o, adi halda yalnız base64-dür.

## Yoxlama siyahısı

- [ ] Sadə variantla müqayisə yazılıb
- [ ] Hər podda resurs limitləri və yoxlamalar var
- [ ] Vacib xidmətin ən azı 2 nüsxəsi var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Kubernetes" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check whether the project needs Kubernetes at all by comparing it with a managed container service
2. PLAN (wait for my approval): if it stays, review requests and limits, probes, replicas, disruption budgets and secrets
3. TEST: kill a pod and drain a node in staging and expect no failed user requests

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Kubernetes Explained in 100 Seconds](https://www.youtube.com/watch?v=PziYflu8cB8) — Fireship, 2:07 (EN)
- ▶ [Курс k8s #1 – Основы Kubernetes – Кубернетес на ОЧЕНЬ простом языке](https://www.youtube.com/watch?v=q_nj340pkQo) — ADV-IT, 22:32 (RU)

**Əlaqəli mövzular:** [Docker](docker.md) · [Liveness və readiness yoxlamaları](../02-reliability-and-resilience/liveness-and-readiness-probes.md) · [Helm paketləri](helm-charts.md) · [Avtomatik miqyaslama](../01-traffic-and-scalability/autoscaling.md)

---

← [Docker](docker.md) · [Yerləşdirmə və CI/CD](README.md) · [Xidmətlərin tapılması](service-discovery.md) →
