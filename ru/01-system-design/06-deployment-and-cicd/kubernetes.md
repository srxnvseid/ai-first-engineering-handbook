[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/kubernetes.md) · [English](../../../en/01-system-design/06-deployment-and-cicd/kubernetes.md) · **Русский**

# Kubernetes

> Система, которая сама запускает, чинит и распределяет множество контейнеров.

## Простыми словами

Как диспетчер большого порта: какой контейнер куда, какой сломан, сколько нужно. Если у вас две лодки, диспетчер не нужен.

## Как это работает

1. Вы описываете желаемое состояние: «3 копии этого приложения».
2. Kubernetes приводит реальность к нему: одна упала — запускает новую.
3. **Pod** — работающая копия, **Service** — постоянный адрес, **Ingress** — вход снаружи.
4. Google GKE, AWS EKS и Azure AKS дают его в управляемом виде.

```mermaid
flowchart TB
D[Deployment: 3] --> P1[Pod] & P2[Pod] & P3[Pod]
S[Service] --> P1 & P2 & P3
I[Ingress] --> S
```

## Реальный сценарий

Стартап из двух человек ставит Kubernetes ради 3 контейнеров. Это 150 $ в месяц и день ухода в неделю. Те же контейнеры на Cloud Run или Railway работают дешевле и без ухода.

## Когда это нужно

- **Нужно:** десятки сервисов, несколько команд, особые требования
- **Пока не нужно:** меньше 10 сервисов: Cloud Run, Railway, Fly.io.

## Где здесь ошибается ИИ

- Предлагает Kubernetes маленькому проекту.
- Не ставит предел памяти, и один pod душит весь сервер.
- Считает `Secret` зашифрованным, хотя по умолчанию это просто base64.

## Чек-лист

- [ ] Записано сравнение с простым вариантом
- [ ] У каждого pod есть лимиты и пробы
- [ ] У важных сервисов минимум 2 копии

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Kubernetes" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check whether the project needs Kubernetes at all by comparing it with a managed container service
2. PLAN (wait for my approval): if it stays, review requests and limits, probes, replicas, disruption budgets and secrets
3. TEST: kill a pod and drain a node in staging and expect no failed user requests

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Курс k8s #1 – Основы Kubernetes – Кубернетес на ОЧЕНЬ простом языке](https://www.youtube.com/watch?v=q_nj340pkQo) — ADV-IT, 22:32 (RU)
- ▶ [Kubernetes Explained in 100 Seconds](https://www.youtube.com/watch?v=PziYflu8cB8) — Fireship, 2:07 (EN)

**Связанные темы:** [Docker](docker.md) · [Пробы liveness и readiness](../02-reliability-and-resilience/liveness-and-readiness-probes.md) · [Helm-чарты](helm-charts.md) · [Автомасштабирование](../01-traffic-and-scalability/autoscaling.md)

---

← [Docker](docker.md) · [Развёртывание и CI/CD](README.md) · [Обнаружение сервисов](service-discovery.md) →
