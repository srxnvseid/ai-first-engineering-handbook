**Azərbaycanca** · [English](../../../en/01-system-design/07-observability-and-operations/distributed-tracing.md) · [Русский](../../../ru/01-system-design/07-observability-and-operations/distributed-tracing.md)

# Paylanmış izləmə (Distributed tracing)

> Bir sorğunun bütün xidmətlərdən keçən yolunu və hər addımın vaxtını görmək.

## Sadə izah

Bağlamanın izləmə nömrəsi: anbardan çıxdı 10:00, gömrük 12:30, kuryer 15:00. Harada ləngidiyi dərhal görünür.

## Necə işləyir

1. Sorğuya bir iz nömrəsi (trace ID) verilir.
2. Hər addım bir span-dır: başlanğıc, müddət, nəticə.
3. Nömrə başlıqla növbəti xidmətə ötürülür.
4. OpenTelemetry standartdır; Sentry, Grafana, Axiom və Langfuse onu göstərir.

```mermaid
flowchart LR
R[Sorğu: 2300 ms] --> A[Auth: 40 ms] --> D[Database: 80 ms] --> L[LLM: 2100 ms] --> S[Yadda saxla: 60 ms]
```

## Real ssenari

AI köməkçi bəzən 14 saniyə cavab verir. Loglar normaldır. İz göstərir: model 3 saniyə, amma eyni sənəd axtarışı 5 dəfə ardıcıl gedib, hərəsi 2 saniyə. Paralel edəndə ümumi vaxt 5 saniyə olur.

## Nə vaxt lazımdır

- **Lazımdır:** sorğu 3-dən çox addım, xidmət və ya model çağırışından keçir
- **Hələ lazım deyil:** bir tətbiq və bir baza: strukturlu loglar kifayətdir.

## AI burada nəyi səhv edir

- Növbədən sonra iz nömrəsini ötürmür və zəncir qırılır.
- Hamısını saxlayır: xərc partlayır.
- İstifadəçi mətnini və açarları span-a yazır.

## Yoxlama siyahısı

- [ ] Bir nömrə ilə bütün yol görünür
- [ ] Xətalı izlər həmişə saxlanır
- [ ] Şəxsi məlumat yazılmır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Distributed tracing" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check which services pass a trace ID, where the chain breaks (queues, webhooks, model calls) and the sampling rules
2. PLAN (wait for my approval): propose OpenTelemetry set-up, span names, useful fields and sampling that always keeps errors
3. TEST: make one slow request across all parts and find the slow step from the trace alone

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [OpenTelemetry: Simplifying Hybrid Cloud Monitoring](https://www.youtube.com/watch?v=hLvwoow3XTk) — IBM Technology, 5:40 (EN)
- ▶ [Распределенная трассировка сервисов с OpenTelemetry](https://www.youtube.com/watch?v=TaNFmJIjmTo) — FunBox Team, 11:08 (RU)

**Əlaqəli mövzular:** [Loglama](logging.md) · [Müşahidə olunma](observability.md) · [Gecikmə](../09-networking-and-protocols/latency.md) · [AI-ın izlənməsi](../../03-ai-systems/llm-observability.md)

---

← [Loglama](logging.md) · [Müşahidə və istismar](README.md) · [Göstəricilər](metrics.md) →
