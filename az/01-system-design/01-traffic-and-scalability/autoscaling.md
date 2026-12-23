**Azərbaycanca** · [English](../../../en/01-system-design/01-traffic-and-scalability/autoscaling.md) · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/autoscaling.md)

# Avtomatik miqyaslama (Autoscaling)

> Yük artanda server sayını avtomatik artırmaq, azalanda azaltmaq.

## Sadə izah

Restoran cümə axşamı əlavə ofisiant çağırır, bazar ertəsi isə yox. Müştərilər gözləmir, sahib də boş oturan ofisiantlara pul vermir.

## Necə işləyir

1. Sistem bir göstəriciyə baxır: CPU, saniyədəki sorğu sayı və ya növbənin uzunluğu.
2. Göstərici həddi keçəndə yeni nüsxə işə salınır.
3. Yük düşəndə bir müddət gözləyir (cooldown) və artıqları söndürür.
4. Minimum sayt dayanmasın, maksimum isə büdcə partlamasın deyə qoyulur.

```mermaid
flowchart LR
M[Göstərici: növbə uzunluğu] --> R{ Həddən çoxdur? }
R -->|hə| P[+ server]
R -->|yox, 5 dəqiqə sakit| N[- server]
```

## Real ssenari

Bilet saytında adi gündə 2 server bəs edir. Konsert satışa çıxanda trafik 30 saniyədə 20 dəfə artır, yeni serverin açılması isə 2 dəqiqə çəkir. İlk 2 dəqiqə sayt donur. Həll: satışdan 10 dəqiqə əvvəl əl ilə 20 server açmaq, sonrasını avtomatikaya buraxmaq.

## Nə vaxt lazımdır

- **Lazımdır:** yük gün ərzində çox dəyişir və ya kampaniyalar olur
- **Hələ lazım deyil:** gündə bir neçə yüz istifadəçi var: bir kiçik server daha ucuz və sadədir.

## AI burada nəyi səhv edir

- Yalnız CPU-ya baxır. LLM cavabını gözləyən server CPU işlətmir, amma tamamilə doludur.
- Maksimum qoymur: hücum və ya sonsuz dövr böyük hesab yaradır.
- Serverləri artırır, bazanın bağlantı sayı isə eyni qalır və baza çökür.

## Yoxlama siyahısı

- [ ] Minimum və maksimum qoyulub
- [ ] Göstərici real tıxacı ölçür (sorğu və ya növbə)
- [ ] Maksimum server sayı bazanın bağlantı limitinə uyğundur
- [ ] Xərc üçün xəbərdarlıq var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Autoscaling" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find the current scaling signal, missing minimum and maximum, slow start-up and the database connection limit
2. PLAN (wait for my approval): choose the metric (requests or queue length), min, max, cooldown and a monthly spending cap
3. TEST: raise load step by step and record when new instances start serving, then check that the maximum is respected

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Kubernetes Autoscaling: HPA vs. VPA vs. Keda vs. CA vs. Karpenter vs. Fargate](https://www.youtube.com/watch?v=hsJ2qtwoWZw) — Anton Putra, 14:38 (EN)
- ▶ [Автоматическое масштабирование в кластере Kubernetes®](https://www.youtube.com/watch?v=uNNqNXsVvaQ) — Yandex Cloud, 37:06 (RU)

**Əlaqəli mövzular:** [Üfüqi miqyaslama](horizontal-scaling.md) · [Soyuq başlanğıc](../10-cost-and-serverless/cold-starts.md) · [Xərcin azaldılması](../10-cost-and-serverless/cost-optimization.md) · [Bağlantı hovuzu](../05-databases-and-data/connection-pooling.md)

---

← [Keşin yenilənməsi](cache-invalidation.md) · [Trafik və miqyaslama](README.md) · [Üfüqi miqyaslama](horizontal-scaling.md) →
