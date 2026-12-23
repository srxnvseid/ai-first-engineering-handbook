**Azərbaycanca** · [English](../../../en/01-system-design/01-traffic-and-scalability/api-gateways.md) · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/api-gateways.md)

# API şlüzü (API gateways)

> Bütün API sorğularının keçdiyi tək giriş: kimlik yoxlaması, limit və log bir yerdə.

## Sadə izah

Hava limanında təhlükəsizlik yoxlaması bir dəfə olur, sonra istənilən qapıya gedirsiniz. Hər qapıda ayrıca yoxlama olsaydı, həm uzun çəkərdi, həm də bir qapı mütləq unudulardı.

## Necə işləyir

1. Mobil tətbiq, sayt və partnyorlar bir ünvana sorğu göndərir.
2. Şlüz tokeni yoxlayır, limiti sayır, sorğunu loga yazır.
3. Yola görə uyğun xidmətə ötürür və cavabı qaytarır.
4. AI üçün xüsusi növü var: LLM gateway. O, açarları gizlədir, xərci sayır və bir model işləməyəndə başqasına keçir.

```mermaid
flowchart LR
M[Mobile] & W[Web] & P[Partner] --> G[API gateway<br/>auth · limits · logs]
G --> U[Users]
G --> O[Orders]
G --> AI[LLM]
```

## Real ssenari

Startapın dörd xidməti var və token yoxlaması dördündə də ayrıca yazılıb. Yeni "hesabatlar" xidmətində onu unudurlar və müştəri məlumatı üç gün açıq qalır. Yoxlama şlüzə köçürüləndən sonra yeni xidmət avtomatik qorunur.

## Nə vaxt lazımdır

- **Lazımdır:** bir neçə xidmət, mobil + veb + partnyor API-si və ya bir neçə LLM təminatçısı var
- **Hələ lazım deyil:** tək Next.js tətbiqiniz var: middleware kifayətdir.

## AI burada nəyi səhv edir

- Biznes məntiqini şlüzə yığır və o, hər dəyişiklikdə toxunulan ikinci monolitə çevrilir.
- Yalnız şlüzə güvənir, xidmətlər isə birbaşa çağırılanda heç nə soruşmur.
- Layihənin ilk günündə, bir xidmət olanda şlüz qurur.

## Yoxlama siyahısı

- [ ] Xidmətlərə şlüzdən yan keçib çatmaq olmur
- [ ] "Bu sənədi görə bilərmi?" yoxlaması xidmətin özündədir
- [ ] Hər sorğunun izləmə ID-si var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "API gateways" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list every service and where it checks auth, limits and logging, and mark the inconsistencies
2. PLAN (wait for my approval): decide which checks move to the gateway, which stay in the service, and how gateway failure is handled
3. TEST: call each service directly and expect a refusal, then call through the gateway with a missing, expired and valid token

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What is API Gateway?](https://www.youtube.com/watch?v=6ULyxuHKxg8) — ByteByteGo, 3:26 (EN)

**Əlaqəli mövzular:** [Sorğu limiti](rate-limiting.md) · [OAuth](../08-security/oauth.md) · [Model seçimi və yönləndirmə](../../03-ai-systems/model-routing.md) · [Tərs proksi](reverse-proxies.md)

---

← [Tərs proksi](reverse-proxies.md) · [Trafik və miqyaslama](README.md) · [CDN (məzmun şəbəkəsi)](cdn.md) →
