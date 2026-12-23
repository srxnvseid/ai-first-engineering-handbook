**Azərbaycanca** · [English](../../en/02-architecture/monolith-and-microservices.md) · [Русский](../../ru/02-architecture/monolith-and-microservices.md)

# Monolit və mikroservislər (Monolith and microservices)

> Hər şeyi bir tətbiqdə saxlamaq, yoxsa ayrı-ayrı kiçik xidmətlərə bölmək seçimi.

## Sadə izah

Kiçik restoranda bir mətbəx var: aşpaz, salat, desert yan-yana. Hər yemək üçün ayrı bina açsanız, ofisiantlar bütün günü yol gedər. Ayrı bina yalnız böyük şirniyyat sexi üçün məna daşıyır.

## Necə işləyir

1. **Monolit:** bir kod, bir deploy, bir baza. Sadə və sürətli.
2. **Modullu monolit:** eyni, amma içəridə aydın sərhədlər var. Çoxlarına ən yaxşı seçimdir.
3. **Mikroservis:** ayrı kod, baza və deploy. Əvəzində şəbəkə xətaları, izləmə və DevOps işi gəlir.
4. Ayırmağın əsaslı səbəbi: fərqli yük, fərqli dil və ya ayrıca komanda.

```mermaid
flowchart LR
subgraph M[Modullu monolit]
A[Sifariş] --- B[Ödəniş] --- C[Bildiriş]
end
M --> D[(Database)]
M -->|yalnız lazım olanda ayır| V[Video emalı]
```

## Real ssenari

4 nəfərlik komanda 9 mikroservislə başlayır. Bir düymənin adı üçün 3 repo dəyişir. Hamısını bir modullu tətbiqə yığırlar: deploy 40 dəqiqədən 6-ya enir. Yalnız video emalı ayrı qalır, çünki ona GPU lazımdır.

## Nə vaxt lazımdır

- **Lazımdır:** ayrı komandalar bir-birini gözləyir və ya bir hissənin yükü kəskin fərqlidir
- **Hələ lazım deyil:** 10 nəfərdən az komanda: monolit.

## AI burada nəyi səhv edir

- "Peşəkar" görünsün deyə mikroservis təklif edir.
- Servisləri ayırır, bazanı isə ortaq saxlayır: hər iki tərəfin çətinliyi qalır.
- Kodu qovluqlara bölür, amma modullar bir-birinin cədvəlinə yazır.

## Yoxlama siyahısı

- [ ] Hər modulun açıq sərhədi var
- [ ] Ayırmaq üçün ölçülmüş səbəb var
- [ ] Bir funksiya bir deploy-la çıxır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Monolith and microservices" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): map modules, who calls whom, which tables each one touches and which parts change or scale differently
2. PLAN (wait for my approval): propose clear module boundaries inside one app and extract a service only where I can name the measured reason
3. TEST: add a check that forbids one module from importing another's internals and run the build

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What Are Microservices Really All About? (And When Not To Use It)](https://www.youtube.com/watch?v=lTAcCNbJ7KE) — ByteByteGo, 4:45 (EN)
- ▶ [Про микросервисы за 8 минут](https://www.youtube.com/watch?v=rCbdQc42eCw) — Merion Academy, 8:01 (RU)

**Əlaqəli mövzular:** [Texnologiya seçimi](choose-a-stack.md) · [Xidmətlərin tapılması](../01-system-design/06-deployment-and-cicd/service-discovery.md) · [Saga nümunəsi](../01-system-design/03-messaging-and-async/saga-pattern.md) · [Dövrə açarı](../01-system-design/02-reliability-and-resilience/circuit-breakers.md)

---

← [Texnologiya seçimi](choose-a-stack.md) · [Arxitektura və sistemli düşüncə](README.md) · [Qərar qeydləri (ADR)](architecture-decisions.md) →
