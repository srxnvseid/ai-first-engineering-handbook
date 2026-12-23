[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/helm-charts.md) · [English](../../../en/01-system-design/06-deployment-and-cicd/helm-charts.md) · **Русский**

# Helm-чарты (Helm charts)

> Собрать файлы Kubernetes в шаблон с переменными и ставить одной командой.

## Простыми словами

Вместо того чтобы делать каждый шкаф самому, вы берёте готовый набор и выбираете цвет и размер. Чарт — это набор, `values.yaml` — ваш выбор.

## Как это работает

1. В шаблоне общая часть, в `values` отличия: число копий, домен, лимиты.
2. У каждой среды свой файл `values`.
3. `helm upgrade` применяет изменение и нумерует его.
4. `helm rollback` возвращает к прежнему номеру.

### Пример кода

```bash
helm lint ./chart
helm template myapp ./chart -f values.prod.yaml | less   # read what will be applied
helm upgrade --install myapp ./chart -f values.prod.yaml --atomic --timeout 5m
helm rollback myapp 3                                    # back to revision 3
```

## Реальный сценарий

Для теста и боевой среды две папки YAML, 14 файлов. В боевой подняли лимит памяти, в тесте забыли, и ошибка видна только в бою. Один чарт и два маленьких `values` показывают разницу в 5 строках.

## Когда это нужно

- **Нужно:** несколько сред Kubernetes или установка готовых программ (Grafana, Redis)
- **Пока не нужно:** Kubernetes не используется.

## Где здесь ошибается ИИ

- Делает переменным всё, и шаблон нечитаем.
- Пишет пароль в `values.yaml`.
- Не указывает версию чужого чарта.

## Чек-лист

- [ ] Вывод `helm template` читают перед выпуском
- [ ] `--atomic` откатывает неудачный выпуск
- [ ] Ключи хранятся отдельно

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Helm charts" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read chart templates and values for secrets, missing limits, latest tags and settings that differ between environments
2. PLAN (wait for my approval): simplify values to what really changes and pin chart versions
3. TEST: render every environment, compare with the cluster, then upgrade and roll back in staging

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [What is Helm in Kubernetes? Helm and Helm Charts explained  – Kubernetes Tutorial 23](https://www.youtube.com/watch?v=-ykwb1d0DXU) — TechWorld with Nana, 14:16 (EN)

**Связанные темы:** [Kubernetes](kubernetes.md) · [Откат](rollbacks.md) · [Инфраструктура как код](infrastructure-as-code.md)

---

← [Terraform](terraform.md) · [Развёртывание и CI/CD](README.md) · [Кэш сборки](build-caching.md) →
