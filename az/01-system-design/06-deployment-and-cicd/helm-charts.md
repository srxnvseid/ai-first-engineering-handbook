**Azərbaycanca** · [English](../../../en/01-system-design/06-deployment-and-cicd/helm-charts.md) · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/helm-charts.md)

# Helm paketləri (Helm charts)

> Kubernetes fayllarını dəyişənli şablona yığıb bir əmrlə quraşdırmaq.

## Sadə izah

Evdə hər şkafı ayrıca düzəltmək əvəzinə hazır dəst alırsınız, yalnız rəngi və ölçünü seçirsiniz. Chart həmin dəstdir, `values.yaml` isə seçimləriniz.

## Necə işləyir

1. Şablonda ümumi hissə, `values` faylında fərqli hissə olur: nüsxə sayı, domen, limit.
2. Hər mühitin öz `values` faylı var.
3. `helm upgrade` dəyişikliyi tətbiq edir və nömrələyir.
4. `helm rollback` əvvəlki nömrəyə qaytarır.

### Kod nümunəsi

```bash
helm lint ./chart
helm template myapp ./chart -f values.prod.yaml | less   # read what will be applied
helm upgrade --install myapp ./chart -f values.prod.yaml --atomic --timeout 5m
helm rollback myapp 3                                    # back to revision 3
```

## Real ssenari

Test və canlı üçün iki ayrı YAML qovluğu var, 14 fayl. Canlıda yaddaş limiti artırılır, testdə unudulur, xəta yalnız canlıda çıxır. Bir chart və iki kiçik `values` faylı fərqi 5 sətirdə göstərir.

## Nə vaxt lazımdır

- **Lazımdır:** Kubernetes-də bir neçə mühit və ya hazır proqram (Grafana, Redis) quraşdırırsınız
- **Hələ lazım deyil:** Kubernetes istifadə etmirsiniz.

## AI burada nəyi səhv edir

- Hər şeyi dəyişən edir və şablon oxunmur.
- Parolu `values.yaml`-a yazır.
- Kənar chart-ın versiyasını göstərmir.

## Yoxlama siyahısı

- [ ] `helm template` nəticəsi yayımdan əvvəl oxunur
- [ ] `--atomic` uğursuz yayımı geri qaytarır
- [ ] Açarlar ayrıca saxlanır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Helm charts" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read chart templates and values for secrets, missing limits, latest tags and settings that differ between environments
2. PLAN (wait for my approval): simplify values to what really changes and pin chart versions
3. TEST: render every environment, compare with the cluster, then upgrade and roll back in staging

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What is Helm in Kubernetes? Helm and Helm Charts explained  – Kubernetes Tutorial 23](https://www.youtube.com/watch?v=-ykwb1d0DXU) — TechWorld with Nana, 14:16 (EN)

**Əlaqəli mövzular:** [Kubernetes](kubernetes.md) · [Geri qaytarma](rollbacks.md) · [Kod kimi infrastruktur](infrastructure-as-code.md)

---

← [Terraform](terraform.md) · [Yerləşdirmə və CI/CD](README.md) · [Build keşi](build-caching.md) →
