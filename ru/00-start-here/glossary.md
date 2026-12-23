[Azərbaycanca](../../az/00-start-here/glossary.md) · [English](../../en/00-start-here/glossary.md) · **Русский**

# Словарь

> 234 термина, каждый одним предложением. У термина со ссылкой есть полный урок.

[0–9](#letter-n) · [A](#letter-a) · [B](#letter-b) · [C](#letter-c) · [D](#letter-d) · [E](#letter-e) · [F](#letter-f) · [G](#letter-g) · [H](#letter-h) · [I](#letter-i) · [J](#letter-j) · [K](#letter-k) · [L](#letter-l) · [M](#letter-m) · [N](#letter-n) · [O](#letter-o) · [P](#letter-p) · [Q](#letter-q) · [R](#letter-r) · [S](#letter-s) · [T](#letter-t) · [U](#letter-u) · [V](#letter-v) · [W](#letter-w) · [X](#letter-x)

<a id="letter-n"></a>

## 0–9

| Термин | Значение |
| --- | --- |
| **2FA / MFA** | Вторая проверка помимо пароля. |

<a id="letter-a"></a>

## A

| Термин | Значение |
| --- | --- |
| **A/B test** | Сравнение двух вариантов на реальных пользователях. |
| **ACID** | Четыре гарантии корректности данных в базе. |
| **A / CNAME record** | DNS-записи, связывающие домен с IP (A) или другим именем (CNAME). |
| [Agent memory (Память агента)](../03-ai-systems/agent-memory.md) | Хранить в файлах или базе знания, которые должны пережить сессию. |
| **AGENTS.md / CLAUDE.md** | Файл правил, который ИИ-агент всегда читает в проекте. |
| [AI agents (ИИ-агенты)](../03-ai-systems/agents.md) | Программа, которая берёт цель, сама выбирает следующий шаг, пользуется инструментами и проверяет результат. |
| [Alerting (Оповещения)](../01-system-design/07-observability-and-operations/alerting.md) | Сообщить нужному человеку в нужное время, что что-то не так. |
| **API** | Правила и адреса, по которым общаются две программы. |
| [API gateways (API-шлюз)](../01-system-design/01-traffic-and-scalability/api-gateways.md) | Единый вход для всех API-запросов: проверка личности, лимиты и логи в одном месте. |
| [API versioning (Версионирование API)](../01-system-design/09-networking-and-protocols/api-versioning.md) | Менять API так, чтобы старые клиенты продолжали работать. |
| [Architecture decision records (Записи решений (ADR))](../02-architecture/architecture-decisions.md) | Записывать важное техническое решение и его причину на одной странице. |
| [Architecture diagrams (Схемы архитектуры)](../02-architecture/architecture-diagrams.md) | Простая картинка, которая показывает систему сразу и живёт рядом с кодом. |
| **Authentication** | Проверка, кто этот пользователь. |
| **Authorization** | Проверка, что пользователю можно. |
| [Autoscaling (Автомасштабирование)](../01-system-design/01-traffic-and-scalability/autoscaling.md) | Автоматическое добавление серверов при росте нагрузки и удаление при спаде. |

<a id="letter-b"></a>

## B

| Термин | Значение |
| --- | --- |
| **BaaS** | Готовый бэкенд: база, вход, файлы (Supabase, Firebase). |
| **Backend** | Серверная часть: хранит данные и проверяет правила. |
| [Backpressure (Обратное давление)](../01-system-design/01-traffic-and-scalability/backpressure.md) | Замедлить или отклонить новую работу, когда система не успевает, вместо тихого падения. |
| [Backups (Резервные копии)](../01-system-design/02-reliability-and-resilience/backups.md) | Копия данных, которая лежит в другом месте и действительно восстанавливается. |
| [Blue-green deployments (Сине-зелёный выпуск)](../01-system-design/06-deployment-and-cicd/blue-green-deployments.md) | Держать две одинаковые среды, подготовить новую и разом перевести на неё трафик. |
| **Branch** | Отдельная ветка работы, не мешающая основному коду. |
| [Build caching (Кэш сборки)](../01-system-design/06-deployment-and-cicd/build-caching.md) | Хранить результаты неизменившихся шагов, чтобы сборка была короче. |

<a id="letter-c"></a>

## C

| Термин | Значение |
| --- | --- |
| [Cache invalidation (Инвалидация кэша)](../01-system-design/01-traffic-and-scalability/cache-invalidation.md) | Удаление или обновление старой копии в кэше, когда меняется источник. |
| [Caching (Кэширование)](../01-system-design/01-traffic-and-scalability/caching.md) | Хранение результата рядом, чтобы не вычислять его каждый раз заново. |
| [Canary releases (Канареечный выпуск)](../01-system-design/06-deployment-and-cicd/canary-releases.md) | Дать новую версию сначала малой доле пользователей и расширять по цифрам. |
| [Capacity planning (Расчёт мощности)](../02-architecture/capacity-planning.md) | Прикинуть на бумаге, сколько нагрузки, места и денег потребует система. |
| [CAP theorem (Теорема CAP)](../01-system-design/05-databases-and-data/cap-theorem.md) | Когда серверы теряют связь, приходится выбирать: верные данные или ответ всегда. |
| [CDN (сеть доставки контента)](../01-system-design/01-traffic-and-scalability/cdn.md) | Сеть, которая хранит копии ваших файлов по миру и отдаёт ближайшую. |
| [Chaos engineering (Хаос-инжиниринг)](../01-system-design/02-reliability-and-resilience/chaos-engineering.md) | Намеренно и под контролем ломать систему, чтобы найти слабые места раньше пользователей. |
| [Choosing a stack (Выбор стека)](../02-architecture/choose-a-stack.md) | Выбирать языки, базу и сервисы по требованиям, а не по моде. |
| **Chunking** | Деление длинного документа на части для поиска. |
| [CI/CD](../01-system-design/06-deployment-and-cicd/ci-cd.md) | Каждое изменение кода автоматически проверяется и автоматически доставляется. |
| [Circuit breakers (Предохранитель)](../01-system-design/02-reliability-and-resilience/circuit-breakers.md) | Временно не обращаться к упавшему сервису и сразу отдавать запасной ответ. |
| **CLI** | Программа, которой управляют командами в терминале. |
| [Clock skew (Расхождение часов)](../01-system-design/09-networking-and-protocols/clock-skew.md) | Часы компьютеров расходятся, и это вызывает ошибки. |
| [Cold starts (Холодный старт)](../01-system-design/10-cost-and-serverless/cold-starts.md) | Функция, которой давно не пользовались, медленно запускается на первом запросе. |
| **Commit** | Одно сохранённое изменение с описанием. |
| [Connection pooling (Пул соединений)](../01-system-design/05-databases-and-data/connection-pooling.md) | Держать готовые соединения с базой и использовать их повторно, а не открывать каждый раз новые. |
| **Container** | Программа со всем нужным в одной коробке. |
| [Context engineering (Инженерия контекста)](../03-ai-systems/context-engineering.md) | Сделать так, чтобы на каждом шаге модель видела именно нужные данные. |
| [CORS](../01-system-design/08-security/cors.md) | Сказать браузеру, каким другим сайтам можно читать ответы этого API. |
| [Cost optimization (Оптимизация расходов)](../01-system-design/10-cost-and-serverless/cost-optimization.md) | Делать ту же работу за меньшие деньги без потери качества. |
| **Cron** | Система запуска задач по расписанию. |
| [Cron jobs (Плановые задачи (cron))](../01-system-design/03-messaging-and-async/cron-jobs.md) | Задача, которая сама запускается в заданное время. |
| **CRUD** | Создать, прочитать, изменить, удалить: 4 базовые операции. |
| [CSRF (запрос от вашего имени)](../01-system-design/08-security/csrf.md) | Другой сайт отправляет действие от вашего имени, пользуясь вашей открытой сессией. |
| **CTA** | Фраза или кнопка с призывом к действию. |

<a id="letter-d"></a>

## D

| Термин | Значение |
| --- | --- |
| [Database indexing (Индексы)](../01-system-design/05-databases-and-data/database-indexing.md) | Список, который помогает базе найти строку, не читая всю таблицу. |
| [Database migrations (Миграции базы данных)](../01-system-design/05-databases-and-data/database-migrations.md) | Безопасно менять структуру базы версионированными файлами. |
| [Dataset (Датасет)](../12-open-source/datasets.md) | Готовый набор данных на одну тему: таблица, тексты, картинки или звук. |
| [DDoS protection (Защита от DDoS)](../01-system-design/08-security/ddos-protection.md) | Выдержать попытки завалить сайт фальшивыми запросами. |
| [Dead letter queues (Очередь недоставленных сообщений)](../01-system-design/03-messaging-and-async/dead-letter-queues.md) | Отдельное место для сообщений, которые не удалось обработать после нескольких попыток. |
| [Deadlocks (Взаимная блокировка)](../01-system-design/04-concurrency-and-memory/deadlocks.md) | Две задачи ждут друг друга, и ни одна не заканчивается. |
| [Dependency hell (Ад зависимостей)](../01-system-design/06-deployment-and-cicd/dependency-hell.md) | Проблемы из-за пакетов, которые конфликтуют, устарели или не нужны. |
| **Deploy** | Выкладка кода на рабочий сервер. |
| **Diff** | Разница между двумя версиями. |
| [Disaster recovery (Аварийное восстановление)](../01-system-design/02-reliability-and-resilience/disaster-recovery.md) | Письменный план, как и за сколько вы вернёте систему после самого плохого дня. |
| [Distributed locks (Распределённые блокировки)](../01-system-design/04-concurrency-and-memory/distributed-locks.md) | Общая блокировка, которая позволяет делать работу только одному из нескольких серверов. |
| [Distributed tracing (Распределённая трассировка)](../01-system-design/07-observability-and-operations/distributed-tracing.md) | Видеть путь одного запроса через все сервисы и время каждого шага. |
| [Distributed transactions (Распределённые транзакции)](../01-system-design/03-messaging-and-async/distributed-transactions.md) | Изменение в нескольких системах либо происходит везде, либо нигде. |
| [DNS](../01-system-design/09-networking-and-protocols/dns.md) | Телефонная книга интернета: превращает имя домена в адрес сервера. |
| [Docker](../01-system-design/06-deployment-and-cicd/docker.md) | Упаковать приложение со всем нужным, чтобы оно везде работало одинаково. |
| **Domain** | Имя сайта, например `example.az`. |

<a id="letter-e"></a>

## E

| Термин | Значение |
| --- | --- |
| **Edge** | Код на серверах рядом с пользователем. |
| [Edge caching (Кэширование на edge)](../01-system-design/01-traffic-and-scalability/edge-caching.md) | Хранение рядом с пользователем не только файлов, но и готовых ответов API и страниц. |
| **Egress** | Исходящий из облака трафик, часто платный. |
| [Embeddings (Эмбеддинги)](../03-ai-systems/embeddings.md) | Превратить смысл текста в список чисел, чтобы похожие смыслы оказались рядом. |
| [Encryption at rest (Шифрование хранимых данных)](../01-system-design/08-security/encryption-at-rest.md) | Сделать данные на дисках, в базе и в бэкапах нечитаемыми без ключа. |
| [Encryption in transit (Шифрование при передаче)](../01-system-design/08-security/encryption-in-transit.md) | Данные идут зашифрованными на каждом участке пути. |
| **Endpoint** | Один конкретный адрес API, например `/api/orders`. |
| **Environment variable** | Настройка вне кода, например ключ. |
| [Error budgets (Бюджет ошибок)](../01-system-design/07-observability-and-operations/error-budgets.md) | Доля сбоев, которую допускает SLO, и правило, как её тратить. |
| [Evals (проверка ИИ)](../03-ai-systems/evals.md) | Измерять качество ответов ИИ на реальных примерах, а не по ощущению. |
| [Event-driven architecture (Событийная архитектура)](../01-system-design/03-messaging-and-async/event-driven-architecture.md) | Сервисы реагируют на события, а не вызывают друг друга напрямую. |
| [Eventual consistency (Согласованность в конечном счёте)](../01-system-design/05-databases-and-data/eventual-consistency.md) | Копии становятся одинаковыми не сразу, а чуть позже. |
| [Exponential backoff (Экспоненциальная задержка)](../01-system-design/02-reliability-and-resilience/exponential-backoff.md) | С каждой неудачей ждать дольше и добавлять случайную часть. |

<a id="letter-f"></a>

## F

| Термин | Значение |
| --- | --- |
| [Failover (Переключение на резерв)](../01-system-design/02-reliability-and-resilience/failover.md) | Передать работу готовому резерву, когда основная часть остановилась. |
| [Feature flags (Флаги функций)](../01-system-design/06-deployment-and-cicd/feature-flags.md) | Выключатель, который включает и выключает функцию без нового выпуска кода. |
| [Дообучение (fine-tuning)](../03-ai-systems/fine-tuning.md) | Немного дообучить готовую модель на ваших примерах, чтобы изменить стиль и поведение. |
| **Foreign key** | Поле, связывающее строку с другой таблицей. |
| **Frontend** | Часть, которую видит и нажимает пользователь. |
| **Full stack** | И фронтенд, и бэкенд. |

<a id="letter-g"></a>

## G

| Термин | Значение |
| --- | --- |
| [Garbage collection (Сборка мусора (GC))](../01-system-design/04-concurrency-and-memory/garbage-collection.md) | Программа сама находит неиспользуемые объекты и освобождает память. |
| **Git** | Инструмент, хранящий все версии кода. |
| [gRPC](../01-system-design/09-networking-and-protocols/grpc.md) | Быстрый протокол со строгим договором, чтобы сервисы вызывали функции друг друга. |
| **Guardrails** | Проверки, ограничивающие действия и слова ИИ. |

<a id="letter-h"></a>

## H

| Термин | Значение |
| --- | --- |
| **Hallucination** | Ложные сведения, которые модель уверенно выдумала. |
| **Harness** | Программа, дающая модели инструменты, память и права (Claude Code, Codex). |
| **Hash** | Необратимый короткий отпечаток. Так хранят пароли. |
| **Headless browser** | Браузер без окна, управляемый программой. |
| [Health checks (Проверки здоровья)](../01-system-design/02-reliability-and-resilience/health-checks.md) | Небольшой адрес, который говорит «сервис работает», и система, которая его регулярно вызывает. |
| [Helm charts (Helm-чарты)](../01-system-design/06-deployment-and-cicd/helm-charts.md) | Собрать файлы Kubernetes в шаблон с переменными и ставить одной командой. |
| [Horizontal scaling (Горизонтальное масштабирование)](../01-system-design/01-traffic-and-scalability/horizontal-scaling.md) | Несколько серверов, делающих одну работу, вместо одного мощного. |
| **Hosting** | Сервис, который держит сайт в интернете. |
| [HTTP/2 and HTTP/3 (HTTP/2 и HTTP/3)](../01-system-design/09-networking-and-protocols/http2-and-http3.md) | Новые версии HTTP: браузер берёт много файлов по одному соединению без очереди. |
| **HTTP status** | Код ответа: 200 — хорошо, 404 — не найдено, 429 — слишком много запросов, 500 — ошибка сервера. |
| **Human in the loop** | Важный шаг подтверждает человек. |

<a id="letter-i"></a>

## I

| Термин | Значение |
| --- | --- |
| [Управление доступом (IAM)](../01-system-design/08-security/iam.md) | Определить, что может делать каждый: человек, сервис, агент. |
| [Idempotency (Идемпотентность)](../01-system-design/02-reliability-and-resilience/idempotency.md) | Одно и то же действие, отправленное несколько раз, срабатывает как один раз. |
| [Inference serving (Запуск модели на сервере)](../03-ai-systems/inference-serving.md) | Запуск открытой модели как API на своей или арендованной GPU. |
| [Infrastructure as code (Инфраструктура как код)](../01-system-design/06-deployment-and-cicd/infrastructure-as-code.md) | Создавать серверы, базы, домены и права из файлов в репозитории, а не кликами в панели. |

<a id="letter-j"></a>

## J

| Термин | Значение |
| --- | --- |
| **JSON** | Простой текстовый формат обмена данными. |
| **JWT** | Подписанный билет входа с данными пользователя. |
| [JWT rotation (JWT и ротация токенов)](../01-system-design/08-security/jwt-rotation.md) | Короткий пропуск и безопасный способ его обновлять. |

<a id="letter-k"></a>

## K

| Термин | Значение |
| --- | --- |
| [Kubernetes](../01-system-design/06-deployment-and-cicd/kubernetes.md) | Система, которая сама запускает, чинит и распределяет множество контейнеров. |

<a id="letter-l"></a>

## L

| Термин | Значение |
| --- | --- |
| [Latency (Задержка)](../01-system-design/09-networking-and-protocols/latency.md) | Время от отправки запроса до получения ответа. |
| **Latency / Throughput** | Задержка одного ответа / объём работы в секунду. |
| [Leader election (Выбор лидера)](../01-system-design/04-concurrency-and-memory/leader-election.md) | Выбрать из равных серверов одного главного, а когда он упадёт — выбрать нового. |
| [Liveness and readiness probes (Пробы liveness и readiness)](../01-system-design/02-reliability-and-resilience/liveness-and-readiness-probes.md) | Два вопроса Kubernetes: «Процесс жив?» и «Может ли он сейчас работать?» |
| **LLM** | Большая языковая модель, продолжающая текст токен за токеном. |
| [LLM observability (Наблюдение за ИИ)](../03-ai-systems/llm-observability.md) | Видеть, что отправлено в каждом вызове ИИ, что вернулось и сколько это стоило. |
| [Load balancing (Балансировка нагрузки)](../01-system-design/01-traffic-and-scalability/load-balancing.md) | Распределение входящих запросов между несколькими серверами. |
| [Local models (Локальные модели)](../03-ai-systems/local-models.md) | Запуск модели на своём компьютере без интернета и оплаты. |
| [Logging (Логирование)](../01-system-design/07-observability-and-operations/logging.md) | Записывать происходящее так, чтобы по записям можно было искать. |
| [Long polling (Длинный опрос)](../01-system-design/03-messaging-and-async/long-polling.md) | Сервер держит запрос открытым, пока не появятся новости. |
| **LoRA** | Дообучение маленькой надстройкой, а не всей модели. |

<a id="letter-m"></a>

## M

| Термин | Значение |
| --- | --- |
| **MAU / DAU** | Активные пользователи за месяц / за день. |
| [MCP](../03-ai-systems/mcp.md) | Общий стандарт для подключения ИИ-программ к инструментам и данным. |
| [Memory leaks (Утечки памяти)](../01-system-design/04-concurrency-and-memory/memory-leaks.md) | Программа не отпускает ненужную память и постепенно раздувается. |
| [Message queues (Очереди сообщений)](../01-system-design/03-messaging-and-async/message-queues.md) | Список, где задачи ждут по порядку, а воркеры берут их по одной. |
| [Metrics (Метрики)](../01-system-design/07-observability-and-operations/metrics.md) | Числа, собранные во времени: количество, скорость, размер. |
| [Model routing (Выбор и маршрутизация моделей)](../03-ai-systems/model-routing.md) | Подобрать модель под каждую задачу и переключиться, когда одна недоступна. |
| [Monitoring (Мониторинг)](../01-system-design/07-observability-and-operations/monitoring.md) | Постоянно следить за важными показателями и замечать, когда они выходят из нормы. |
| [Monolith and microservices (Монолит и микросервисы)](../02-architecture/monolith-and-microservices.md) | Выбор: держать всё в одном приложении или разделить на маленькие сервисы. |
| **Monorepo** | Несколько проектов в одном репозитории. |
| [Multi-agent systems (Мультиагентные системы)](../03-ai-systems/multi-agent.md) | Разделить большую работу между несколькими агентами, у каждого свой контекст. |
| **Multimodal** | Модель, работающая ещё с картинками, звуком и видео. |
| [Multi-region deployments (Развёртывание в нескольких регионах)](../01-system-design/02-reliability-and-resilience/multi-region-deployments.md) | Работа системы в нескольких точках мира: ради скорости, устойчивости или закона. |
| [Multi-tenancy (Мультиарендность)](../02-architecture/multi-tenancy.md) | Одна программа обслуживает много компаний и никогда не смешивает их данные. |
| **MVP** | Самая маленькая версия для проверки идеи. |

<a id="letter-n"></a>

## N

| Термин | Значение |
| --- | --- |
| **N+1 query** | Отдельный запрос на каждую строку вместо одного на весь список. |
| **Nameserver** | Указывает, кто управляет DNS-записями домена. |
| [Network partitions (Разделение сети)](../01-system-design/09-networking-and-protocols/network-partitions.md) | Серверы работают, но не видят друг друга. |

<a id="letter-o"></a>

## O

| Термин | Значение |
| --- | --- |
| [OAuth](../01-system-design/08-security/oauth.md) | Вход или ограниченный доступ через другой сервис, без знания пароля пользователя. |
| **Object storage** | Хранилище картинок, видео и файлов (S3, R2). |
| [Observability (Наблюдаемость)](../01-system-design/07-observability-and-operations/observability.md) | Возможность понять, что происходит внутри системы, снаружи и без нового кода. |
| [On-call (Дежурство)](../01-system-design/07-observability-and-operations/on-call.md) | Заранее знать, кто отвечает, если в это время что-то сломается. |
| **Open source** | Программа с открытым кодом, используемая по лицензии. |
| **Open weights** | Модель, файлы которой можно скачать и запустить у себя. |
| [Optimistic locking (Оптимистичная блокировка)](../01-system-design/04-concurrency-and-memory/optimistic-locking.md) | Менять без блокировки, но при записи проверять, не изменил ли это кто-то ещё. |
| **ORM** | Библиотека для работы с базой кодом вместо SQL. |
| **OWASP** | Открытая организация по веб-безопасности и её список угроз. |

<a id="letter-p"></a>

## P

| Термин | Значение |
| --- | --- |
| [p99 latency (Задержка p99)](../01-system-design/09-networking-and-protocols/p99-latency.md) | Число, которое показывает, сколько длится самый медленный 1% запросов. |
| [Partitioning (Партиционирование)](../01-system-design/05-databases-and-data/partitioning.md) | Разделить одну большую таблицу на части внутри той же базы. |
| [Pessimistic locking (Пессимистичная блокировка)](../01-system-design/04-concurrency-and-memory/pessimistic-locking.md) | Заблокировать строку до изменения, чтобы остальные ждали. |
| [Postmortems (Постмортемы (разбор инцидента))](../01-system-design/07-observability-and-operations/postmortems.md) | Записать, чему научил инцидент, не ища виноватого. |
| **Presigned URL** | Подписанная ссылка с временным доступом к файлу. |
| **Primary key** | Уникальный номер строки в таблице. |
| [Production incidents (Инциденты в рабочей среде)](../01-system-design/07-observability-and-operations/production-incidents.md) | Кто, что и в каком порядке делает, когда живая система вредит пользователям. |
| **Production / Staging** | Среда реальных пользователей / тестовая копия перед релизом. |
| [Prompt caching and AI cost (Кэш промпта и цена ИИ)](../03-ai-systems/prompt-caching-and-cost.md) | Не платить полную цену за повторяющийся промпт и держать счёт за ИИ под контролем. |
| [Prompt engineering (Промпт-инжиниринг)](../03-ai-systems/prompt-engineering.md) | Ясно сказать модели, что вам нужно, на каких фактах и в каком виде. |
| [Prompt injection](../03-ai-systems/prompt-injection.md) | Команда, спрятанная в тексте, который читает модель, меняет её поведение. |
| **Prompt / System prompt** | Задача для модели / её постоянные правила. |
| [Pub/Sub (публикация и подписка)](../01-system-design/03-messaging-and-async/pub-sub.md) | Объявить событие один раз, чтобы его услышали все, кому интересно. |
| **Pull request** | Запрос на проверку и слияние изменения. |

<a id="letter-q"></a>

## Q

| Термин | Значение |
| --- | --- |
| **QPS / RPS** | Запросов в секунду. |
| **Quantization** | Сжатие модели для слабого компьютера. |
| [Query optimization (Оптимизация запросов)](../01-system-design/05-databases-and-data/query-optimization.md) | Получить тот же результат, заставив базу делать меньше работы. |

<a id="letter-r"></a>

## R

| Термин | Значение |
| --- | --- |
| [Race conditions (Состояние гонки)](../01-system-design/04-concurrency-and-memory/race-conditions.md) | Результат зависит от того, какое из двух действий закончится первым. |
| [RAG (ответы по документам)](../03-ai-systems/rag.md) | Найти нужную часть ваших документов и показать модели до ответа. |
| [Rate limiting (Ограничение запросов)](../01-system-design/01-traffic-and-scalability/rate-limiting.md) | Ограничение числа запросов, которые один пользователь может отправить за период. |
| [Read replicas (Реплики для чтения)](../01-system-design/05-databases-and-data/read-replicas.md) | Отправлять запросы на чтение в копии основной базы. |
| **Realtime** | Изменения видны сразу без перезагрузки. |
| **Reasoning model** | Модель, которая рассуждает перед ответом. |
| [Replication (Репликация)](../01-system-design/05-databases-and-data/replication.md) | Постоянно обновляемая копия базы на нескольких серверах. |
| **Repository** | Папка проекта под управлением git. |
| **Request / Response** | Запрос клиента и ответ сервера. |
| [Requirements first (Сначала требования)](../02-architecture/requirements-first.md) | Записать на одной странице, что строим, для кого и в каких пределах, до кода. |
| **Reranking** | Пересортировка результатов второй моделью. |
| [Retries (Повторные попытки)](../01-system-design/02-reliability-and-resilience/retries.md) | Повторная отправка запроса после временного сбоя. |
| [Reverse proxies (Обратный прокси)](../01-system-design/01-traffic-and-scalability/reverse-proxies.md) | Посредник перед серверами, который первым принимает все запросы. |
| **RLS** | Правило базы для каждой строки: кто может её видеть. |
| [Rollbacks (Откат)](../01-system-design/06-deployment-and-cicd/rollbacks.md) | Быстро вернуться от неудачного выпуска к последнему рабочему состоянию. |
| [Rolling deployments (Постепенное обновление)](../01-system-design/06-deployment-and-cicd/rolling-deployments.md) | Обновлять серверы по одному, пока остальные работают. |
| **RPO / RTO** | Сколько данных можно потерять / как быстро восстановиться. |

<a id="letter-s"></a>

## S

| Термин | Значение |
| --- | --- |
| **SaaS** | Онлайн-программа с ежемесячной оплатой. |
| [Saga pattern (Паттерн «Сага»)](../01-system-design/03-messaging-and-async/saga-pattern.md) | Разбить долгую операцию на шаги и для каждого написать шаг отмены. |
| **Schema** | Структура таблиц и полей базы. |
| [Schema versioning (Версионирование схемы)](../01-system-design/05-databases-and-data/schema-versioning.md) | Нумеровать форму данных, чтобы старые и новые версии жили вместе. |
| **Scraping** | Автоматический сбор данных с сайта. |
| **SDK** | Готовая библиотека для работы с API сервиса. |
| [Secrets management (Управление секретами)](../01-system-design/08-security/secrets-management.md) | Хранить API-ключи, пароли и токены вне кода, в надёжном месте, и регулярно менять. |
| **Self-hosting** | Запуск программы на своём сервере. |
| [Semantic versioning (Семантическое версионирование)](../01-system-design/09-networking-and-protocols/semantic-versioning.md) | Номер версии, который говорит, насколько рискованно обновление. |
| **SEO** | Работа, чтобы сайт находили в поиске. |
| [Serverless limits (Ограничения serverless)](../01-system-design/10-cost-and-serverless/serverless-limits.md) | Пределы serverless-функции: время, память, размер, соединения. |
| [Server-sent events (SSE) (События от сервера (SSE))](../01-system-design/03-messaging-and-async/server-sent-events.md) | Сервер шлёт браузеру серию обновлений по одному открытому соединению. |
| [Service discovery (Обнаружение сервисов)](../01-system-design/06-deployment-and-cicd/service-discovery.md) | Сервисы автоматически находят текущие адреса друг друга. |
| **Session** | Время, пока сервер помнит пользователя. |
| **SFU** | Сервер, раздающий видео участникам группового звонка. |
| [Sharding (Шардирование)](../01-system-design/05-databases-and-data/sharding.md) | Разделить данные между несколькими отдельными базами. |
| **Skill (SKILL.md)** | Папка, которая учит агента одной работе. |
| **SLA** | Официальное обещание доступности клиенту. |
| [SLIs (SLI (измеряемый показатель))](../01-system-design/07-observability-and-operations/slis.md) | Точное измерение: получил ли пользователь хороший сервис. |
| [SLOs (SLO (целевой уровень))](../01-system-design/07-observability-and-operations/slos.md) | Записать цифрами, насколько хорошо должен работать сервис. |
| **Spec-driven development** | Сначала требования, затем код от ИИ по ним. |
| **SPF, DKIM, DMARC** | DNS-записи, доказывающие, что письмо действительно от вас. |
| **SQL** | Язык запросов к базе данных. |
| [SQL injection (SQL-инъекция)](../01-system-design/08-security/sql-injection.md) | Текст, введённый пользователем, попадает в базу как команда. |
| [SSRF (обман сервера)](../01-system-design/08-security/ssrf.md) | Заставить ваш сервер обратиться по адресу пользователя, в том числе во внутреннюю сеть. |
| **SSR / SSG** | Сборка страницы при запросе / заранее на сервере. |
| [Streaming UX (Потоковый ответ)](../03-ai-systems/streaming-ux.md) | Показывать ответ по мере написания, а не ждать его целиком. |
| [Structured output (Структурированный ответ)](../03-ai-systems/structured-output.md) | Модель отвечает не свободным текстом, а фиксированными полями, понятными программе. |
| **STUN / TURN** | Вспомогательные серверы для соединения устройств в видеозвонке. |
| **Subagent** | Агент-помощник с отдельной задачей от главного. |
| [Systems thinking (Системное мышление)](../02-architecture/systems-thinking.md) | Смотреть не на части, а на связи, петли и задержки между ними. |

<a id="letter-t"></a>

## T

| Термин | Значение |
| --- | --- |
| [Tail latency (Хвостовая задержка)](../01-system-design/09-networking-and-protocols/tail-latency.md) | В запросе из многих частей все ждут самую медленную. |
| [TCP vs UDP (TCP и UDP)](../01-system-design/09-networking-and-protocols/tcp-vs-udp.md) | Два способа передачи: один — без потерь и по порядку, другой — быстрый, но без гарантий. |
| **Technical debt** | Отложенная ради скорости работа, которая потом дороже. |
| **Temperature** | Настройка разнообразия ответов. |
| [Terraform](../01-system-design/06-deployment-and-cicd/terraform.md) | Инструмент, который описывает облако в файлах и строит его командами `plan` и `apply`. |
| [Thread safety (Потокобезопасность)](../01-system-design/04-concurrency-and-memory/thread-safety.md) | Код остаётся верным, когда его одновременно используют несколько запросов или потоков. |
| [Throughput (Пропускная способность)](../01-system-design/09-networking-and-protocols/throughput.md) | Сколько работы система делает за период: запросов в секунду, токенов в минуту. |
| [Timeouts (Таймауты)](../01-system-design/02-reliability-and-resilience/timeouts.md) | Заранее решить, сколько вы готовы ждать ответа. |
| [TLS и HTTPS](../01-system-design/08-security/tls.md) | Протокол, который шифрует разговор браузера с сервером и подтверждает, что сайт настоящий. |
| **Token** | Кусочек текста для модели. Цена считается по токенам. |
| [Tokens and context (Токены и контекст)](../03-ai-systems/tokens-and-context.md) | Единица, которой модель читает текст (токен), и объём, который она видит за раз (контекст). |
| [Tool calling (Вызов инструментов)](../03-ai-systems/tool-calling.md) | Модель выбирает и вызывает ваши функции: посмотреть в базе, посчитать, отправить. |
| **Transaction** | Группа операций: либо все, либо ни одной. |
| **TTS / STT** | Текст в речь / речь в текст. |

<a id="letter-u"></a>

## U

| Термин | Значение |
| --- | --- |
| **Uptime** | Доля времени, когда сервис работает. |
| **UTM** | Метка в ссылке: с какой рекламы пришёл клиент. |

<a id="letter-v"></a>

## V

| Термин | Значение |
| --- | --- |
| [Vector search (Векторный поиск)](../03-ai-systems/vector-search.md) | Быстро найти среди миллионов эмбеддингов самые близкие к вопросу. |
| **Vendor lock-in** | Когда уйти от сервиса очень трудно. |
| [Vertical scaling (Вертикальное масштабирование)](../01-system-design/01-traffic-and-scalability/vertical-scaling.md) | Дать тому же серверу больше CPU, памяти или диска, не меняя архитектуру. |
| **Vibe coding** | Создание программ разговором с ИИ без чтения кода. |
| **VPS** | Арендованный виртуальный сервер. |

<a id="letter-w"></a>

## W

| Термин | Значение |
| --- | --- |
| [WAF (экран веб-приложений)](../01-system-design/08-security/waf.md) | Фильтр перед сайтом, который не пропускает подозрительные запросы. |
| [Webhooks (Вебхуки)](../01-system-design/03-messaging-and-async/webhooks.md) | Другой сервис сам обращается к вашему адресу, когда что-то произошло. |
| [WebSockets (WebSocket)](../01-system-design/03-messaging-and-async/websockets.md) | Постоянно открытое соединение между браузером и сервером, где любая сторона может писать когда угодно. |
| **Worktree** | Вторая папка того же репозитория для параллельной работы. |

<a id="letter-x"></a>

## X

| Термин | Значение |
| --- | --- |
| [XSS (чужой скрипт на сайте)](../01-system-design/08-security/xss.md) | Скрипт злоумышленника выполняется в браузере другого пользователя. |

## Не нашли термин?

```text
Explain [term] in 3 sentences to someone who builds apps with AI but is not an engineer.
Give one everyday comparison, say when I would meet it, and name the mistake people make with it. Reply in Russian.
```

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
