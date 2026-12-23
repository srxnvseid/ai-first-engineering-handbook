**Azərbaycanca** · [English](../../en/02-architecture/README.md) · [Русский](../../ru/02-architecture/README.md)

# Arxitektura və sistemli düşüncə

> Hissələri deyil, bütövü görmək: nə qurmaq, nə qədər böyük və niyə məhz belə.

Birinci hissədə ayrı-ayrı anlayışları öyrəndiniz. Bu hissə onları birləşdirir.

AI istənilən arxitekturanı bir dəqiqəyə çəkir. Sizin işiniz hansının **lazım olduğunu** seçməkdir. Buna görə ardıcıllıq vacibdir: əvvəl tələb, sonra rəqəm, sonra ən sadə sxem, ən sonda texnologiya adı.

```mermaid
flowchart LR
P[Problem] --> R[Tələblər] --> N[Rəqəmlər] --> S[Ən sadə sxem] --> D[Qərar qeydi] --> M[Ölç və dəyiş]
M --> R
```

## Dərslər

| # | Dərs | Nə haqqındadır |
| --- | --- | --- |
| 1 | [Sistemli düşüncə](systems-thinking.md) | Hissələrə yox, onların arasındakı əlaqələrə, dövrələrə və gecikmələrə baxmaq. |
| 2 | [Əvvəl tələblər](requirements-first.md) | Kod yazmazdan əvvəl nəyin, kimin üçün və hansı hədlərlə qurulduğunu bir səhifədə yazmaq. |
| 3 | [Gücün hesablanması](capacity-planning.md) | Sistemin nə qədər yük, yaddaş və pul istəyəcəyini kağız üzərində təxmin etmək. |
| 4 | [Texnologiya seçimi](choose-a-stack.md) | Layihəyə uyğun dil, baza və xidmətləri tələblərə görə, dəbə görə yox, seçmək. |
| 5 | [Monolit və mikroservislər](monolith-and-microservices.md) | Hər şeyi bir tətbiqdə saxlamaq, yoxsa ayrı-ayrı kiçik xidmətlərə bölmək seçimi. |
| 6 | [Qərar qeydləri (ADR)](architecture-decisions.md) | Vacib texniki qərarı və səbəbini bir səhifədə yazıb saxlamaq. |
| 7 | [Çoxmüştərili sistem](multi-tenancy.md) | Bir proqramın çox şirkətə xidmət etməsi və onların məlumatının heç vaxt qarışmaması. |
| 8 | [Sxem çəkmək](architecture-diagrams.md) | Sistemi bir baxışda göstərən və kodla birlikdə yaşayan sadə şəkil. |

## Real hadisə modelləri

Bunlar tədris üçün ümumiləşdirilmiş ssenarilərdir, rəqəmlər nümunədir.

### Üç istifadəçi, on iki servis

Komanda AI-ın məsləhəti ilə mikroservislərlə başlayır. Üç ay sonra məhsul yoxdur, 12 deploy xətti var. **Həll:** bir tətbiq, içəridə aydın modullar.

### Heç kimin xatırlamadığı qərar

"Niyə Redis var?" Cavabı bilən adam işdən çıxıb, heç kim silməyə cəsarət etmir. **Həll:** hər böyük qərara bir səhifəlik qeyd.

### Yaxşılaşdırma, pisləşdirmə

Dəstək cavabları sürətlənsin deyə bot qoyulur, müştərilər daha çox yazır, növbə uzanır. **Həll:** yalnız bir rəqəmə yox, bütün dövrəyə baxmaq.

## Hazır nümunələr

[İstinad arxitekturaları](reference-architectures.md): AI SaaS, marketpleys, rezervasiya, çat və video zəng, kontent zavodu. Hər birində sxem, xidmətlər, aylıq xərc və əsas risklər var.

---

[Əsas səhifə](../../README.md)
