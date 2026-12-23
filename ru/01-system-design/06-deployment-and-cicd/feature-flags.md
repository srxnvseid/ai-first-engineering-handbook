[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/feature-flags.md) · [English](../../../en/01-system-design/06-deployment-and-cicd/feature-flags.md) · **Русский**

# Флаги функций (Feature flags)

> Выключатель, который включает и выключает функцию без нового выпуска кода.

## Простыми словами

В доме свет не включается одной кнопкой, у каждой комнаты свой выключатель. Проблема на кухне — гасите только кухню.

## Как это работает

1. Код выходит выключенным.
2. Сначала включаете для команды, потом для 5% пользователей, потом для всех.
3. При проблеме закрываете одним кликом.
4. Готовые решения — PostHog, Cloudflare Flagship, LaunchDarkly; в простом случае хватит таблицы в базе.

### Пример кода

```ts
// decided on the server; if the flag service is down, use the safe default
const useNewCheckout = await flags.isEnabled("new-checkout", {
  userId: user.id,
  default: false,
});
return useNewCheckout ? newCheckout(cart) : oldCheckout(cart);
```

## Реальный сценарий

В воскресенье новый ИИ-поиск начинает отвечать плохо. Без флага нужны 15 минут и ноутбук, чтобы откатить и выпустить. С флагом вы выключаете его с телефона за 10 секунд.

## Когда это нужно

- **Нужно:** риск велик, функция открывается постепенно или вы пробуете ИИ-модель
- **Пока не нужно:** мелкая правка текста.

## Где здесь ошибается ИИ

- Не удаляет старые флаги, и код зарастает `if`.
- Проверяет флаг только в браузере, а API открыт всем.
- Не пишет, что будет, если сервис флагов недоступен.

## Чек-лист

- [ ] У каждого флага есть владелец и дата удаления
- [ ] Значение по умолчанию безопасно
- [ ] Флаг проверяется и на сервере

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Feature flags" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list current flags with owner, age and default, and risky features that have no switch
2. PLAN (wait for my approval): choose which features get a flag, the rollout steps, the metric to watch and the removal date
3. TEST: turn the flag service off and check the safe default, then toggle a flag and time how fast users see it

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Feature Toggles! Безопасные релизы с фича флагами](https://www.youtube.com/watch?v=3wgp4Y9f4aY) — Константин Козловский, 14:58 (RU)
- ▶ [What are Feature Flags?](https://www.youtube.com/watch?v=AJa2B-twtG4) — IBM Technology, 6:40 (EN)

**Связанные темы:** [Канареечный выпуск](canary-releases.md) · [Откат](rollbacks.md) · [CI/CD](ci-cd.md)

---

← [Обнаружение сервисов](service-discovery.md) · [Развёртывание и CI/CD](README.md) · [Сине-зелёный выпуск](blue-green-deployments.md) →
