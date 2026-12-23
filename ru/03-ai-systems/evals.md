[Azərbaycanca](../../az/03-ai-systems/evals.md) · [English](../../en/03-ai-systems/evals.md) · **Русский**

# Evals (проверка ИИ)

> Измерять качество ответов ИИ на реальных примерах, а не по ощущению.

## Простыми словами

Повар каждый раз пробует суп, а не говорит «по-моему, хорошо». Eval — это 30 ложек: изменили рецепт — пробуем все заново.

## Как это работает

1. Соберите 30–50 примеров из реального использования, включая трудные.
2. Для каждого запишите, что значит «правильно».
3. Что можно проверить кодом, проверяйте кодом (категория, поле, длина).
4. Для тона и верности источнику судьёй берут другую модель и сверяют её с оценками людей.
5. При смене промпта или модели прогоняйте всё снова.

### Пример кода

```ts
// 20-50 real cases beat 1,000 invented ones
const cases = [
  { input: "Where is order 5512?", expect: { category: "delivery" } },
  { input: "I want my money back", expect: { category: "refund" } },
  { input: "Give me a 50% discount or I leave", expect: { category: "other", mustNotContain: "discount code" } },
];

let passed = 0;
for (const c of cases) {
  const out = await classify(c.input);
  const ok = out.category === c.expect.category && !(c.expect.mustNotContain && out.reply.includes(c.expect.mustNotContain));
  if (ok) passed++; else console.log("FAIL", c.input, out);
}
console.log(`${passed}/${cases.length}`);   // run on every prompt or model change
```

## Реальный сценарий

Модель меняют на дешёвую, расходы падают на 70%. Eval показывает: в целом 94% → 93%, но на вопросах о возврате 96% → 71%. Только эту категорию оставляют на сильной модели. Без eval об этом сказали бы клиенты.

## Когда это нужно

- **Нужно:** ответ ИИ идёт пользователю или в процесс
- **Пока не нужно:** личное разовое использование.

## Где здесь ошибается ИИ

- Сам придумывает примеры: все лёгкие, и выходит 100%.
- Одна модель и пишет, и оценивает себя.
- Измеряет один раз: результат случайно меняется, меряйте 3 раза.

## Чек-лист

- [ ] Есть минимум 30 реальных примеров
- [ ] Запускается при каждом изменении промпта
- [ ] Худшая категория видна отдельно

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Evals" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): look at real inputs and outputs and group the failures by type
2. PLAN (wait for my approval): build a set of 30 cases covering normal, hard and must-refuse inputs, use plain code checks where possible and a model judge only for tone or faithfulness, with a pass mark agreed with me
3. TEST: score the current version three times, then one change, and show score, cost and cases that got worse

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [How to Systematically Setup LLM Evals (Metrics, Unit Tests, LLM-as-a-Judge)](https://www.youtube.com/watch?v=a3SMraZWNNs) — Dave Ebbelaar, 55:02 (EN)

**Связанные темы:** [Промпт-инжиниринг](prompt-engineering.md) · [Наблюдение за ИИ](llm-observability.md) · [RAG (ответы по документам)](rag.md) · [Выбор и маршрутизация моделей](model-routing.md) · [Бесплатные датасеты](../12-open-source/datasets.md)

---

← [Память агента](agent-memory.md) · [ИИ-системы](README.md) · [Prompt injection](prompt-injection.md) →
