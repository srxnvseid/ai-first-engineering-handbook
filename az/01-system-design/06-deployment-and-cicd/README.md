**Azərbaycanca** · [English](../../../en/01-system-design/06-deployment-and-cicd/README.md) · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/README.md)

# Yerləşdirmə və CI/CD

> Kodu istifadəçiyə təhlükəsiz çatdırmaq və səhv olanda dəqiqələr içində geri qaytarmaq.

AI ilə kodu tez yazırsınız, yəni daha tez-tez yayımlayırsınız. Hər yayım kiçik risk deməkdir. Yaxşı proses riski sıfıra endirmir, onu kiçik və geri qaytarıla bilən edir.

Kiçik komandaya bu kifayətdir: hər pull request üçün avtomatik yoxlama, önizləmə ünvanı və bir düymə ilə geri qayıtma.

```mermaid
flowchart LR
C[git push] --> T[Yoxlama] --> B[Build] --> S[Staging] --> P[Canlı 5%] --> A[Canlı 100%]
P -. xəta .-> R[Rollback]
```

## Dərslər

| # | Dərs | Nə haqqındadır |
| --- | --- | --- |
| 1 | [CI/CD](ci-cd.md) | Hər kod dəyişikliyinin avtomatik yoxlanması və canlıya avtomatik çatdırılması. |
| 2 | [Docker](docker.md) | Tətbiqi bütün ehtiyacları ilə bir qutuya yığıb hər yerdə eyni işlətmək. |
| 3 | [Kubernetes](kubernetes.md) | Çoxlu konteyneri avtomatik işlədən, bərpa edən və bölüşdürən sistem. |
| 4 | [Xidmətlərin tapılması](service-discovery.md) | Xidmətlərin bir-birinin hazırkı ünvanını avtomatik tapması. |
| 5 | [Funksiya açarları](feature-flags.md) | Yeni imkanı kodu yenidən yayımlamadan açıb-bağlamağa imkan verən açar. |
| 6 | [Mavi-yaşıl yayım](blue-green-deployments.md) | İki eyni mühit saxlamaq, yenisini hazırlayıb trafiki bir anda ona keçirmək. |
| 7 | [Kanareyka yayımı](canary-releases.md) | Yeni versiyanı əvvəl istifadəçilərin kiçik hissəsinə vermək və rəqəmlərə baxıb genişləndirmək. |
| 8 | [Tədricən yeniləmə](rolling-deployments.md) | Serverləri bir-bir yeniləmək ki, qalanları işləməyə davam etsin. |
| 9 | [Geri qaytarma](rollbacks.md) | Səhv yayımı tez bir zamanda əvvəlki işlək vəziyyətə qaytarmaq. |
| 10 | [Kod kimi infrastruktur](infrastructure-as-code.md) | Server, baza, domen və icazələri paneldə kliklə yox, repo-dakı fayllarla yaratmaq. |
| 11 | [Terraform](terraform.md) | Buludu fayllarla təsvir edib `plan` və `apply` əmrləri ilə quran alət. |
| 12 | [Helm paketləri](helm-charts.md) | Kubernetes fayllarını dəyişənli şablona yığıb bir əmrlə quraşdırmaq. |
| 13 | [Build keşi](build-caching.md) | Dəyişməyən addımların nəticəsini saxlayıb build-i qısaltmaq. |
| 14 | [Asılılıq xaosu](dependency-hell.md) | Bir-biri ilə uyğun gəlməyən, köhnəlmiş və ya lazımsız paketlərin yaratdığı problemlər. |

## Real hadisə modelləri

Bunlar tədris üçün ümumiləşdirilmiş ssenarilərdir, rəqəmlər nümunədir.

### "latest" sürprizi

Server `node:latest` şəklini çəkir, gecə yeni böyük versiya çıxır və heç kim kodu dəyişmədən tətbiq açılmır. **Həll:** dəqiq versiya nömrəsi.

### Kəsilən ödənişlər

Yayım zamanı köhnə server dərhal söndürülür, yarımçıq ödənişlər itir. **Həll:** yeni sorğu qəbul etməyi dayandırıb mövcudları bitirmək.

### Bir gecədə sınan build

Kilid faylı (lockfile) repo-da yoxdur, dolayı paket yenilənir və build sınır. **Həll:** lockfile saxlamaq və `npm ci` istifadə etmək.

## Azərbaycanca video

- ▶ [Git #12 - GitHub. GitHub nədir, nə işimizə yarayır](https://www.youtube.com/watch?v=wJusOf192Rs) — Sattar Amrahov, 5:42
- ▶ [Docker nədir? – Container nədir? – Ubuntu-ya Docker-in Quraşdırılması və Docker Nümunəsi](https://www.youtube.com/watch?v=xTg0OiFatQM) — Samir Mirzayev, 24:30
- ▶ [Kubernetes öyrənirik – E11: High-Performance Computing və Kubernetes - Giriş](https://www.youtube.com/watch?v=lpUupLz_wwI) — Cloud and Serverless community Azerbaijan, 56:38

---

[Əsas səhifə](../../../README.md)
