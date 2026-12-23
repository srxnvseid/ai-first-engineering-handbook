[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/blue-green-deployments.md) · [English](../../../en/01-system-design/06-deployment-and-cicd/blue-green-deployments.md) · **Русский**

# Сине-зелёный выпуск (Blue-green deployments)

> Держать две одинаковые среды, подготовить новую и разом перевести на неё трафик.

## Простыми словами

В театре две сцены. Спектакль идёт на первой, на второй ставят новые декорации. Готово — свет переходит туда. Декорация упала — свет сразу возвращается.

## Как это работает

1. Синяя работает, на зелёную ставят новую версию.
2. Зелёную проверяют в реальной среде и прогревают.
3. Одно переключение отправляет трафик на зелёную.
4. Синюю какое-то время держат готовой, чтобы вернуться за секунды.

```mermaid
flowchart LR
U[Пользователи] --> R{Router}
R -->|100%| B[Blue v1]
R -.->|когда готово| G[Green v2]
B & G --> D[(Database)]
```

## Реальный сценарий

На Vercel у каждого выпуска свой адрес, а домен просто указывает на него. При ошибке «Instant Rollback» возвращает старый выпуск за секунды. Это готовая сине-зелёная модель. Главное условие: новая версия не должна менять базу так, чтобы старая не могла её читать.

## Когда это нужно

- **Нужно:** простой недопустим и важен полный возврат
- **Пока не нужно:** две среды — дорого: постепенный (rolling) выпуск.

## Где здесь ошибается ИИ

- Забывает, что база у версий общая.
- Не прогревает кэш, и первая минута медленная.
- Сразу удаляет старую среду.

## Чек-лист

- [ ] Обратное переключение проверено
- [ ] База подходит обеим версиям
- [ ] Фоновые воркеры не работают дважды

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Blue-green deployments" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): describe how a release switches traffic today and what both versions share (database, cache, queues)
2. PLAN (wait for my approval): plan the two environments, the checks before switching, warm-up and the way back
3. TEST: switch both ways under load and expect no failed requests and no data the old version cannot read

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Top 5 Most-Used Deployment Strategies](https://www.youtube.com/watch?v=AWVTKBUnoIg) — ByteByteGo, 10:00 (EN)

**Связанные темы:** [Канареечный выпуск](canary-releases.md) · [Откат](rollbacks.md) · [Миграции базы данных](../05-databases-and-data/database-migrations.md)

---

← [Флаги функций](feature-flags.md) · [Развёртывание и CI/CD](README.md) · [Канареечный выпуск](canary-releases.md) →
