[Azərbaycanca](../../az/00-start-here/glossary.md) · **English** · [Русский](../../ru/00-start-here/glossary.md)

# Glossary

> 234 terms, one sentence each. A linked term has a full lesson.

[0–9](#letter-n) · [A](#letter-a) · [B](#letter-b) · [C](#letter-c) · [D](#letter-d) · [E](#letter-e) · [F](#letter-f) · [G](#letter-g) · [H](#letter-h) · [I](#letter-i) · [J](#letter-j) · [K](#letter-k) · [L](#letter-l) · [M](#letter-m) · [N](#letter-n) · [O](#letter-o) · [P](#letter-p) · [Q](#letter-q) · [R](#letter-r) · [S](#letter-s) · [T](#letter-t) · [U](#letter-u) · [V](#letter-v) · [W](#letter-w) · [X](#letter-x)

<a id="letter-n"></a>

## 0–9

| Term | Meaning |
| --- | --- |
| **2FA / MFA** | A second check besides the password. |

<a id="letter-a"></a>

## A

| Term | Meaning |
| --- | --- |
| **A/B test** | Comparing two versions on real users. |
| **ACID** | Four guarantees that a database keeps data correct. |
| **A / CNAME record** | DNS records that link a domain to an IP (A) or another name (CNAME). |
| [Agent memory](../03-ai-systems/agent-memory.md) | Keeping knowledge that must survive between sessions in files or a database. |
| **AGENTS.md / CLAUDE.md** | The rules file an AI agent always reads in a project. |
| [AI agents](../03-ai-systems/agents.md) | A program that takes a goal, chooses the next step itself, uses tools and checks the result. |
| [Alerting](../01-system-design/07-observability-and-operations/alerting.md) | Telling the right person at the right time that something is wrong. |
| **API** | The agreed way and addresses for two programs to talk. |
| [API gateways](../01-system-design/01-traffic-and-scalability/api-gateways.md) | One entrance for all API requests, with identity checks, limits and logs in one place. |
| [API versioning](../01-system-design/09-networking-and-protocols/api-versioning.md) | Changing an API while older clients keep working. |
| [Architecture decision records](../02-architecture/architecture-decisions.md) | Writing an important technical decision and its reason on one page. |
| [Architecture diagrams](../02-architecture/architecture-diagrams.md) | A simple picture that shows the system at a glance and lives next to the code. |
| **Authentication** | Checking who the user is. |
| **Authorization** | Checking what the user may do. |
| [Autoscaling](../01-system-design/01-traffic-and-scalability/autoscaling.md) | Adding servers automatically when load grows and removing them when it falls. |

<a id="letter-b"></a>

## B

| Term | Meaning |
| --- | --- |
| **BaaS** | A ready backend service: database, login, files (Supabase, Firebase). |
| **Backend** | The server part that stores data and checks rules. |
| [Backpressure](../01-system-design/01-traffic-and-scalability/backpressure.md) | Slowing down or refusing new work when the system cannot keep up, instead of quietly crashing. |
| [Backups](../01-system-design/02-reliability-and-resilience/backups.md) | A copy of your data that lives elsewhere and can really be restored. |
| [Blue-green deployments](../01-system-design/06-deployment-and-cicd/blue-green-deployments.md) | Keeping two identical environments, preparing the new one and moving traffic at once. |
| **Branch** | A separate line of work that does not disturb the main code. |
| [Build caching](../01-system-design/06-deployment-and-cicd/build-caching.md) | Keeping the results of unchanged steps to make builds shorter. |

<a id="letter-c"></a>

## C

| Term | Meaning |
| --- | --- |
| [Cache invalidation](../01-system-design/01-traffic-and-scalability/cache-invalidation.md) | Removing or refreshing the old copy in the cache when the source changes. |
| [Caching](../01-system-design/01-traffic-and-scalability/caching.md) | Keeping a result close by so you do not compute it again every time. |
| [Canary releases](../01-system-design/06-deployment-and-cicd/canary-releases.md) | Giving a new version to a small share of users first and widening it by the numbers. |
| [Capacity planning](../02-architecture/capacity-planning.md) | Estimating on paper how much load, storage and money a system will need. |
| [CAP theorem](../01-system-design/05-databases-and-data/cap-theorem.md) | When servers lose contact, you must choose between correct data and always answering. |
| [CDN](../01-system-design/01-traffic-and-scalability/cdn.md) | A network that keeps copies of your files around the world and serves the nearest one. |
| [Chaos engineering](../01-system-design/02-reliability-and-resilience/chaos-engineering.md) | Breaking the system on purpose, under control, to find weak spots before users do. |
| [Choosing a stack](../02-architecture/choose-a-stack.md) | Choosing languages, databases and services by requirements, not by fashion. |
| **Chunking** | Splitting a long document into pieces for search. |
| [CI/CD](../01-system-design/06-deployment-and-cicd/ci-cd.md) | Every code change is checked automatically and delivered automatically. |
| [Circuit breakers](../01-system-design/02-reliability-and-resilience/circuit-breakers.md) | Pausing calls to a failing service and giving a fallback answer at once. |
| **CLI** | A program you control with typed commands. |
| [Clock skew](../01-system-design/09-networking-and-protocols/clock-skew.md) | Computers' clocks differ, and this causes mistakes. |
| [Cold starts](../01-system-design/10-cost-and-serverless/cold-starts.md) | A function that has not been used for a while starts slowly on the first request. |
| **Commit** | One saved change with a description. |
| [Connection pooling](../01-system-design/05-databases-and-data/connection-pooling.md) | Keeping database connections ready and reusing them instead of opening a new one each time. |
| **Container** | A program with everything it needs in one box. |
| [Context engineering](../03-ai-systems/context-engineering.md) | Making sure the model sees exactly the information it needs at each step. |
| [CORS](../01-system-design/08-security/cors.md) | Telling the browser which other sites may read this API's answers. |
| [Cost optimization](../01-system-design/10-cost-and-serverless/cost-optimization.md) | Doing the same work for less money without losing quality. |
| **Cron** | A system that starts work on a schedule. |
| [Cron jobs](../01-system-design/03-messaging-and-async/cron-jobs.md) | A task that starts by itself at a set time. |
| **CRUD** | Create, read, update, delete: the 4 basic data operations. |
| [CSRF](../01-system-design/08-security/csrf.md) | Another site sends an action in your name using your open session. |
| **CTA** | The line or button that asks the user to act. |

<a id="letter-d"></a>

## D

| Term | Meaning |
| --- | --- |
| [Database indexing](../01-system-design/05-databases-and-data/database-indexing.md) | A list that helps the database find a row without reading the whole table. |
| [Database migrations](../01-system-design/05-databases-and-data/database-migrations.md) | Changing the database structure safely with versioned files. |
| [Dataset](../12-open-source/datasets.md) | A ready collection of data on one topic: a table, texts, images or sound. |
| [DDoS protection](../01-system-design/08-security/ddos-protection.md) | Surviving attempts to drown the site in fake requests. |
| [Dead letter queues](../01-system-design/03-messaging-and-async/dead-letter-queues.md) | A separate place for messages that could not be processed after several tries. |
| [Deadlocks](../01-system-design/04-concurrency-and-memory/deadlocks.md) | Two jobs wait for each other and neither ever finishes. |
| [Dependency hell](../01-system-design/06-deployment-and-cicd/dependency-hell.md) | Trouble from packages that clash, are outdated or are not needed. |
| **Deploy** | Putting code on the live server. |
| **Diff** | The difference between two versions. |
| [Disaster recovery](../01-system-design/02-reliability-and-resilience/disaster-recovery.md) | A written plan for how, and how fast, you bring the system back after the worst day. |
| [Distributed locks](../01-system-design/04-concurrency-and-memory/distributed-locks.md) | A shared lock that lets only one of several servers do a certain job. |
| [Distributed tracing](../01-system-design/07-observability-and-operations/distributed-tracing.md) | Seeing one request's path through every service and how long each step took. |
| [Distributed transactions](../01-system-design/03-messaging-and-async/distributed-transactions.md) | A change across several systems either happens everywhere or nowhere. |
| [DNS](../01-system-design/09-networking-and-protocols/dns.md) | The internet's phone book, which turns a domain name into a server address. |
| [Docker](../01-system-design/06-deployment-and-cicd/docker.md) | Packing an app with everything it needs so it runs the same everywhere. |
| **Domain** | The name of a site, such as `example.az`. |

<a id="letter-e"></a>

## E

| Term | Meaning |
| --- | --- |
| **Edge** | Code that runs on servers near the user. |
| [Edge caching](../01-system-design/01-traffic-and-scalability/edge-caching.md) | Keeping not only files but also API answers and pages ready at a point near the user. |
| **Egress** | Traffic leaving the cloud, often billed. |
| [Embeddings](../03-ai-systems/embeddings.md) | Turning the meaning of a text into a list of numbers so similar meanings end up close. |
| [Encryption at rest](../01-system-design/08-security/encryption-at-rest.md) | Making data on disks, in databases and in backups unreadable without a key. |
| [Encryption in transit](../01-system-design/08-security/encryption-in-transit.md) | Data travels encrypted on every step of its way. |
| **Endpoint** | One specific address of an API, such as `/api/orders`. |
| **Environment variable** | A setting kept outside the code, such as a key. |
| [Error budgets](../01-system-design/07-observability-and-operations/error-budgets.md) | The share of failure an SLO allows, and the rule for spending it. |
| [Evals](../03-ai-systems/evals.md) | Measuring the quality of AI answers on real examples instead of by feeling. |
| [Event-driven architecture](../01-system-design/03-messaging-and-async/event-driven-architecture.md) | Services react to events instead of calling each other directly. |
| [Eventual consistency](../01-system-design/05-databases-and-data/eventual-consistency.md) | Copies become the same not at once, but a little later. |
| [Exponential backoff](../01-system-design/02-reliability-and-resilience/exponential-backoff.md) | Waiting longer after each failed attempt and adding a random part. |

<a id="letter-f"></a>

## F

| Term | Meaning |
| --- | --- |
| [Failover](../01-system-design/02-reliability-and-resilience/failover.md) | Moving work to a ready standby when the main part stops. |
| [Feature flags](../01-system-design/06-deployment-and-cicd/feature-flags.md) | A switch that turns a feature on or off without releasing code again. |
| [Fine-tuning](../03-ai-systems/fine-tuning.md) | Training a ready model a little more on your examples to change its style and behaviour. |
| **Foreign key** | A field that links a row to another table. |
| **Frontend** | The part the user sees and clicks. |
| **Full stack** | Both frontend and backend. |

<a id="letter-g"></a>

## G

| Term | Meaning |
| --- | --- |
| [Garbage collection](../01-system-design/04-concurrency-and-memory/garbage-collection.md) | The program finds unused objects by itself and frees their memory. |
| **Git** | A tool that keeps every version of the code. |
| [gRPC](../01-system-design/09-networking-and-protocols/grpc.md) | A fast protocol with a strict contract for services that call each other's functions. |
| **Guardrails** | Checks that limit what AI can do and say. |

<a id="letter-h"></a>

## H

| Term | Meaning |
| --- | --- |
| **Hallucination** | False information a model states with confidence. |
| **Harness** | The program that runs a model with tools, memory and permissions (Claude Code, Codex). |
| **Hash** | A short fingerprint that cannot be reversed. Passwords are stored this way. |
| **Headless browser** | A browser without a window, controlled by a program. |
| [Health checks](../01-system-design/02-reliability-and-resilience/health-checks.md) | A small address that says the service works, and a system that calls it regularly. |
| [Helm charts](../01-system-design/06-deployment-and-cicd/helm-charts.md) | Packing Kubernetes files into a template with variables and installing it with one command. |
| [Horizontal scaling](../01-system-design/01-traffic-and-scalability/horizontal-scaling.md) | Running several servers that do the same job instead of one powerful server. |
| **Hosting** | The service that keeps a site on the internet. |
| [HTTP/2 and HTTP/3](../01-system-design/09-networking-and-protocols/http2-and-http3.md) | Newer HTTP versions that let a browser fetch many files over one connection without queueing. |
| **HTTP status** | The answer code: 200 fine, 404 not found, 429 too many requests, 500 server error. |
| **Human in the loop** | A person approves the important step. |

<a id="letter-i"></a>

## I

| Term | Meaning |
| --- | --- |
| [IAM](../01-system-design/08-security/iam.md) | Deciding what each person, service or agent may do. |
| [Idempotency](../01-system-design/02-reliability-and-resilience/idempotency.md) | The same action sent several times has the effect of one. |
| [Inference serving](../03-ai-systems/inference-serving.md) | Running an open model as an API on your own or a rented GPU. |
| [Infrastructure as code](../01-system-design/06-deployment-and-cicd/infrastructure-as-code.md) | Creating servers, databases, domains and permissions from files in a repo, not by clicking in a dashboard. |

<a id="letter-j"></a>

## J

| Term | Meaning |
| --- | --- |
| **JSON** | A simple text format programs use to exchange data. |
| **JWT** | A signed login ticket with user details inside. |
| [JWT rotation](../01-system-design/08-security/jwt-rotation.md) | A short-lived access pass and a safe way to renew it. |

<a id="letter-k"></a>

## K

| Term | Meaning |
| --- | --- |
| [Kubernetes](../01-system-design/06-deployment-and-cicd/kubernetes.md) | A system that runs, repairs and spreads many containers automatically. |

<a id="letter-l"></a>

## L

| Term | Meaning |
| --- | --- |
| [Latency](../01-system-design/09-networking-and-protocols/latency.md) | The time from sending a request to getting the answer. |
| **Latency / Throughput** | The delay of one answer / the work done per second. |
| [Leader election](../01-system-design/04-concurrency-and-memory/leader-election.md) | Picking one of several equal servers to be in charge, and picking a new one when it dies. |
| [Liveness and readiness probes](../01-system-design/02-reliability-and-resilience/liveness-and-readiness-probes.md) | Two questions from Kubernetes: "Is the process alive?" and "Can it work right now?" |
| **LLM** | A large language model that continues text token by token. |
| [LLM observability](../03-ai-systems/llm-observability.md) | Seeing what was sent in each AI call, what came back and what it cost. |
| [Load balancing](../01-system-design/01-traffic-and-scalability/load-balancing.md) | Splitting incoming requests across several servers. |
| [Local models](../03-ai-systems/local-models.md) | Running a model on your own computer with no internet and no payment. |
| [Logging](../01-system-design/07-observability-and-operations/logging.md) | Writing what happens in the system as records you can search. |
| [Long polling](../01-system-design/03-messaging-and-async/long-polling.md) | The server holds the request open until there is news. |
| **LoRA** | Teaching a model with a small add-on instead of retraining it all. |

<a id="letter-m"></a>

## M

| Term | Meaning |
| --- | --- |
| **MAU / DAU** | Active users per month / per day. |
| [MCP](../03-ai-systems/mcp.md) | A shared standard for connecting AI programs to tools and data. |
| [Memory leaks](../01-system-design/04-concurrency-and-memory/memory-leaks.md) | A program does not release memory it no longer needs and keeps swelling. |
| [Message queues](../01-system-design/03-messaging-and-async/message-queues.md) | A list where tasks wait in line and workers take them one by one. |
| [Metrics](../01-system-design/07-observability-and-operations/metrics.md) | Numbers collected over time: counts, rates, sizes. |
| [Model routing](../03-ai-systems/model-routing.md) | Choosing the right model for each job and switching when one is down. |
| [Monitoring](../01-system-design/07-observability-and-operations/monitoring.md) | Watching a system's important numbers all the time and noticing when they leave the normal range. |
| [Monolith and microservices](../02-architecture/monolith-and-microservices.md) | Choosing between one app for everything and many small separate services. |
| **Monorepo** | Several projects kept in one repository. |
| [Multi-agent systems](../03-ai-systems/multi-agent.md) | Splitting a big job between several agents, each with its own context. |
| **Multimodal** | A model that works with images, sound and video as well as text. |
| [Multi-region deployments](../01-system-design/02-reliability-and-resilience/multi-region-deployments.md) | Running the system in several places in the world, for speed, resilience or law. |
| [Multi-tenancy](../02-architecture/multi-tenancy.md) | One program serves many companies and never mixes their data. |
| **MVP** | The smallest version that can test an idea. |

<a id="letter-n"></a>

## N

| Term | Meaning |
| --- | --- |
| **N+1 query** | One extra query per row instead of one for the whole list. |
| **Nameserver** | Says who manages the DNS records of a domain. |
| [Network partitions](../01-system-design/09-networking-and-protocols/network-partitions.md) | Servers are running but cannot see each other. |

<a id="letter-o"></a>

## O

| Term | Meaning |
| --- | --- |
| [OAuth](../01-system-design/08-security/oauth.md) | Signing in or getting limited access through another service, without knowing the user's password. |
| **Object storage** | Storage for images, video and files (S3, R2). |
| [Observability](../01-system-design/07-observability-and-operations/observability.md) | Being able to understand what happens inside a system from outside, without writing new code. |
| [On-call](../01-system-design/07-observability-and-operations/on-call.md) | Knowing beforehand who answers when something breaks at a given time. |
| **Open source** | Software with public code, used under its licence. |
| **Open weights** | A model whose files you can download and run yourself. |
| [Optimistic locking](../01-system-design/04-concurrency-and-memory/optimistic-locking.md) | Change without a lock, but when saving, check whether someone changed it meanwhile. |
| **ORM** | A library that works with a database through code instead of SQL. |
| **OWASP** | An open organisation for web security and its list of risks. |

<a id="letter-p"></a>

## P

| Term | Meaning |
| --- | --- |
| [p99 latency](../01-system-design/09-networking-and-protocols/p99-latency.md) | The number that shows how long the slowest 1% of requests take. |
| [Partitioning](../01-system-design/05-databases-and-data/partitioning.md) | Splitting one big table into smaller parts inside the same database. |
| [Pessimistic locking](../01-system-design/04-concurrency-and-memory/pessimistic-locking.md) | Locking a row before changing it, so others wait. |
| [Postmortems](../01-system-design/07-observability-and-operations/postmortems.md) | Writing down what you learned after an incident, without looking for someone to blame. |
| **Presigned URL** | A signed link that gives temporary access to a file. |
| **Primary key** | The unique id of each row in a table. |
| [Production incidents](../01-system-design/07-observability-and-operations/production-incidents.md) | Who does what, and in what order, when the live system is hurting users. |
| **Production / Staging** | The environment of real users / the test copy before release. |
| [Prompt caching and AI cost](../03-ai-systems/prompt-caching-and-cost.md) | Not paying full price for a repeated prompt each time, and keeping the AI bill under control. |
| [Prompt engineering](../03-ai-systems/prompt-engineering.md) | Telling the model clearly what you want, with which facts and in what form. |
| [Prompt injection](../03-ai-systems/prompt-injection.md) | A command hidden in text the model reads changes its behaviour. |
| **Prompt / System prompt** | The task given to a model / its standing rules. |
| [Pub/Sub](../01-system-design/03-messaging-and-async/pub-sub.md) | Announcing an event once so everyone interested hears it. |
| **Pull request** | A request to review and join a change into the main code. |

<a id="letter-q"></a>

## Q

| Term | Meaning |
| --- | --- |
| **QPS / RPS** | Requests per second. |
| **Quantization** | Shrinking a model so it runs on a weaker computer. |
| [Query optimization](../01-system-design/05-databases-and-data/query-optimization.md) | Getting the same result while making the database do less work. |

<a id="letter-r"></a>

## R

| Term | Meaning |
| --- | --- |
| [Race conditions](../01-system-design/04-concurrency-and-memory/race-conditions.md) | The result depends on which of two jobs finishes first. |
| [RAG](../03-ai-systems/rag.md) | Finding the right part of your documents and showing it to the model before it answers. |
| [Rate limiting](../01-system-design/01-traffic-and-scalability/rate-limiting.md) | Capping how many requests one user can send in a given time. |
| [Read replicas](../01-system-design/05-databases-and-data/read-replicas.md) | Sending read queries to copies of the main database. |
| **Realtime** | Changes appear at once without reloading. |
| **Reasoning model** | A model that thinks step by step before answering. |
| [Replication](../01-system-design/05-databases-and-data/replication.md) | Keeping a constantly updated copy of the database on several servers. |
| **Repository** | A project folder managed by git. |
| **Request / Response** | The client's question and the server's answer. |
| [Requirements first](../02-architecture/requirements-first.md) | Writing on one page what is built, for whom and within what limits, before any code. |
| **Reranking** | Sorting search results again with a second model. |
| [Retries](../01-system-design/02-reliability-and-resilience/retries.md) | Sending a request again after a temporary failure. |
| [Reverse proxies](../01-system-design/01-traffic-and-scalability/reverse-proxies.md) | A middleman in front of your servers that receives every request first. |
| **RLS** | A database rule for each row: who may see it. |
| [Rollbacks](../01-system-design/06-deployment-and-cicd/rollbacks.md) | Quickly returning from a bad release to the last working state. |
| [Rolling deployments](../01-system-design/06-deployment-and-cicd/rolling-deployments.md) | Updating servers one by one while the rest keep working. |
| **RPO / RTO** | How much data you may lose / how fast you recover. |

<a id="letter-s"></a>

## S

| Term | Meaning |
| --- | --- |
| **SaaS** | Online software paid for monthly. |
| [Saga pattern](../01-system-design/03-messaging-and-async/saga-pattern.md) | Splitting a long operation into small steps, each with its own undo step. |
| **Schema** | The structure of tables and fields in a database. |
| [Schema versioning](../01-system-design/05-databases-and-data/schema-versioning.md) | Numbering the shape of your data so old and new versions can live together. |
| **Scraping** | Collecting data from a site automatically. |
| **SDK** | A ready library for working with a service's API. |
| [Secrets management](../01-system-design/08-security/secrets-management.md) | Keeping API keys, passwords and tokens outside the code in a safe place and changing them regularly. |
| **Self-hosting** | Running software on your own server. |
| [Semantic versioning](../01-system-design/09-networking-and-protocols/semantic-versioning.md) | A version number that says how risky an update is. |
| **SEO** | Work that helps a site be found in search. |
| [Serverless limits](../01-system-design/10-cost-and-serverless/serverless-limits.md) | Limits of a serverless function: time, memory, size and connections. |
| [Server-sent events (SSE)](../01-system-design/03-messaging-and-async/server-sent-events.md) | The server sends a series of updates to the browser over one open connection. |
| [Service discovery](../01-system-design/06-deployment-and-cicd/service-discovery.md) | Services find each other's current address automatically. |
| **Session** | The time during which the server remembers a user. |
| **SFU** | The server that passes video to everyone in a group call. |
| [Sharding](../01-system-design/05-databases-and-data/sharding.md) | Splitting data across several separate databases. |
| **Skill (SKILL.md)** | A folder that teaches an agent how to do one job. |
| **SLA** | A formal uptime promise to a customer. |
| [SLIs](../01-system-design/07-observability-and-operations/slis.md) | An exact measurement that shows whether users got good service. |
| [SLOs](../01-system-design/07-observability-and-operations/slos.md) | Writing down in numbers how well a service should work. |
| **Spec-driven development** | Writing the spec first and having AI code from it. |
| **SPF, DKIM, DMARC** | DNS records that prove an email really came from you. |
| **SQL** | The language for asking a database for data. |
| [SQL injection](../01-system-design/08-security/sql-injection.md) | Text typed by a user reaches the database as a command. |
| [SSRF](../01-system-design/08-security/ssrf.md) | Making your server call an address chosen by the user, including your internal network. |
| **SSR / SSG** | Building a page on request / in advance on the server. |
| [Streaming UX](../03-ai-systems/streaming-ux.md) | Showing an answer as it is written instead of waiting for all of it. |
| [Structured output](../03-ai-systems/structured-output.md) | The model answers in fixed fields a program can read, not free text. |
| **STUN / TURN** | Helper servers that connect two devices in a video call. |
| **Subagent** | A helper agent given a separate task by the main one. |
| [Systems thinking](../02-architecture/systems-thinking.md) | Looking at the links, loops and delays between parts instead of the parts themselves. |

<a id="letter-t"></a>

## T

| Term | Meaning |
| --- | --- |
| [Tail latency](../01-system-design/09-networking-and-protocols/tail-latency.md) | In a request made of many parts, the slowest part makes everyone wait. |
| [TCP vs UDP](../01-system-design/09-networking-and-protocols/tcp-vs-udp.md) | Two ways to send data: one complete and in order, the other fast with no guarantee. |
| **Technical debt** | Work postponed for a quick fix that costs more later. |
| **Temperature** | A setting for how varied answers are. |
| [Terraform](../01-system-design/06-deployment-and-cicd/terraform.md) | A tool that describes the cloud in files and builds it with `plan` and `apply`. |
| [Thread safety](../01-system-design/04-concurrency-and-memory/thread-safety.md) | Code stays correct when several requests or threads use it at the same moment. |
| [Throughput](../01-system-design/09-networking-and-protocols/throughput.md) | How much work a system does in a period: requests per second, tokens per minute. |
| [Timeouts](../01-system-design/02-reliability-and-resilience/timeouts.md) | Deciding in advance how long you are willing to wait for an answer. |
| [TLS](../01-system-design/08-security/tls.md) | The protocol that encrypts the talk between browser and server and proves the site is real. |
| **Token** | A piece of text a model reads. Prices are per token. |
| [Tokens and context](../03-ai-systems/tokens-and-context.md) | The unit a model reads text in (token) and the amount it can see at once (context). |
| [Tool calling](../03-ai-systems/tool-calling.md) | The model chooses and calls your functions: look in a database, calculate, send. |
| **Transaction** | A group of operations done all together or not at all. |
| **TTS / STT** | Text to speech / speech to text. |

<a id="letter-u"></a>

## U

| Term | Meaning |
| --- | --- |
| **Uptime** | The share of time a service works. |
| **UTM** | A link ending that shows which advert a visitor came from. |

<a id="letter-v"></a>

## V

| Term | Meaning |
| --- | --- |
| [Vector search](../03-ai-systems/vector-search.md) | Quickly finding the closest embeddings to a question among millions. |
| **Vendor lock-in** | When leaving one service becomes very hard. |
| [Vertical scaling](../01-system-design/01-traffic-and-scalability/vertical-scaling.md) | Giving the same server more CPU, memory or disk without changing the design. |
| **Vibe coding** | Building software by talking to AI without reading the code. |
| **VPS** | A rented virtual server. |

<a id="letter-w"></a>

## W

| Term | Meaning |
| --- | --- |
| [WAF](../01-system-design/08-security/waf.md) | A filter in front of the site that keeps suspicious requests out. |
| [Webhooks](../01-system-design/03-messaging-and-async/webhooks.md) | Another service calls your address when something happens. |
| [WebSockets](../01-system-design/03-messaging-and-async/websockets.md) | A connection that stays open between browser and server, where either side can write at any time. |
| **Worktree** | A second folder of the same repository for parallel work. |

<a id="letter-x"></a>

## X

| Term | Meaning |
| --- | --- |
| [XSS](../01-system-design/08-security/xss.md) | An attacker's script runs in another user's browser. |

## Term missing?

```text
Explain [term] in 3 sentences to someone who builds apps with AI but is not an engineer.
Give one everyday comparison, say when I would meet it, and name the mistake people make with it. Reply in English.
```

---

[← Section](README.md) · [Home](../../README.en.md)
