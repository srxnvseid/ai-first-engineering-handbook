[Azərbaycanca](../../az/11-design/README.md) · [English](../../en/11-design/README.md) · **Русский**

# Дизайн: идеи, компоненты и 3D

> Источники и способ работы, чтобы сайт, сделанный с ИИ, не выглядел «сайтом от ИИ».

**В этом разделе:** [three.js: готовые компоненты](threejs-components.md)

## Способ работы

```mermaid
flowchart LR
  A[Найти 3 примера] --> B[Написать DESIGN.md] --> C[Собрать один экран] --> D[Сравнить скриншоты] --> E[Остальные экраны]
  D --> C
```

1. **Примеры:** возьмите 3 картинки с Mobbin, Landbook или Recent. Для каждой запишите, что нравится: «отступы», «размер заголовка».
2. **DESIGN.md:** цвета, шрифты, отступы, запреты. Готовые примеры — в [awesome-design-md](https://github.com/VoltAgent/awesome-design-md).
3. **Один экран:** сделайте и доведите только один, а не весь сайт.
4. **Сравнение:** пусть агент снимет скриншот и перечислит отличия.

### Заготовка DESIGN.md

```markdown
# Design
Feeling: a calm, well-lit salon. Not a tech startup.
Colours: background #FAF7F2, text #1F1B16, accent #B4532A (only for the main button). No gradients.
Type: headings "Fraunces" 600, text "Inter" 400/500. Sizes 14 / 16 / 20 / 28 / 44. Line length under 70 characters.
Space: steps of 8. Sections 96 on desktop, 56 on mobile. Corners 10. Borders instead of shadows.
Motion: 200 ms ease-out, only on things the user touches. Respect prefers-reduced-motion.
Never: purple gradients, three equal cards with icons, emoji as icons, centred paragraphs, fake reviews.
States: every screen has empty, loading, error and long-text versions. Azerbaijani words are long: test with real text.
```

## Сайты для вдохновения

| Сайт | Что там | Цена |
| --- | --- | --- |
| [Mobbin](https://mobbin.com) | Экраны и сценарии реальных приложений, MCP | ограниченно бесплатно; Pro $10/мес (за год) |
| [Landbook](https://land-book.com) | Галерея сайтов и секций | бесплатно + Pro |
| [Recent](https://recent.design) | Избранные веб, моушн, логотипы | бесплатно |
| [Dark Design](https://dark.design) | Тёмные сайты | бесплатно |
| [Dribbble](https://dribbble.com) | Визуальные идеи (не всегда реальные продукты) | бесплатно |

## Готовые компоненты и инструменты

| Название | Что это | Заметка |
| --- | --- | --- |
| [shadcn/ui](https://ui.shadcn.com) | Основа React-компонентов, код остаётся у вас | бесплатно |
| [tweakcn](https://tweakcn.com) | Редактор тем для shadcn | бесплатно |
| [React Bits](https://reactbits.dev) | 239 анимированных компонентов | бесплатно + Pro; прочтите лицензию |
| [Aceternity UI](https://ui.aceternity.com) | 119+ анимированных блоков, Tailwind + Motion | бесплатно + платные шаблоны |
| [Magic UI](https://magicui.design) | Эффекты для лендингов | открытый код |
| [lucide-animated](https://lucide-animated.com) | Анимированные иконки | MIT |
| [LottieFiles](https://lottiefiles.com/free-animations) | Готовые маленькие анимации | бесплатно + платно |
| [CodeFronts](https://codefronts.com) | CSS и Tailwind для копирования | бесплатно |
| [unDraw](https://undraw.co) | Иллюстрации в вашем цвете | бесплатно |
| [Ultramock](https://ultramock.io) | Мокапы устройств | на сайте |
| [ForgeGUI](https://www.forgegui.com) | Игровой интерфейс с ИИ | есть проба |
| [TinyPNG](https://tinypng.com) | Сжатие картинок | бесплатный лимит |
| [JSON Crack](https://jsoncrack.com) | Показывает JSON схемой | бесплатно |
| [websiteprompts.ai](https://websiteprompts.ai) | Готовые промпты для сайтов | на сайте |

### Добавить компонент

```powershell
npx shadcn@latest init
```

```powershell
npx shadcn@latest add button dialog form
```

```powershell
npx shadcn@latest add @react-bits/SplitText-TS-TW
```

## Как узнать «ИИ-вид»

- [ ] Нет фиолетово-синих градиентов и свечения.
- [ ] Нет ряда из трёх одинаковых карточек с иконками.
- [ ] Заголовок конкретный: что и для кого. Не «Измени будущее».
- [ ] На картинках реальный продукт.
- [ ] Контраст минимум 4,5:1, кнопка минимум 44 пикселя.
- [ ] Везде можно дойти с клавиатуры.

Навыки: [impeccable, frontend-design, web-design-guidelines](../07-skills-and-workflows/README.md)

- ▶ [Создание красивого 3D сайта на Three.js](https://www.youtube.com/watch?v=go01B9Xd0HM) — WebDesign Master, 1:02:02 (RU)
- ▶ [Build a Mindblowing 3D Portfolio Website // Three.js Beginner’s Tutorial](https://www.youtube.com/watch?v=Q7AOvWpIVHU) — Fireship, 15:38 (EN)

---

[Главная](../../README.ru.md)
