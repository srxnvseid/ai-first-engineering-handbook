**Azərbaycanca** · [English](../../en/00-start-here/glossary.md) · [Русский](../../ru/00-start-here/glossary.md)

# Lüğət

> 234 termin, hər biri bir cümlə ilə. Link olan terminin tam dərsi var.

[0–9](#letter-n) · [A](#letter-a) · [B](#letter-b) · [C](#letter-c) · [D](#letter-d) · [E](#letter-e) · [F](#letter-f) · [G](#letter-g) · [H](#letter-h) · [I](#letter-i) · [J](#letter-j) · [K](#letter-k) · [L](#letter-l) · [M](#letter-m) · [N](#letter-n) · [O](#letter-o) · [P](#letter-p) · [Q](#letter-q) · [R](#letter-r) · [S](#letter-s) · [T](#letter-t) · [U](#letter-u) · [V](#letter-v) · [W](#letter-w) · [X](#letter-x)

<a id="letter-n"></a>

## 0–9

| Termin | İzah |
| --- | --- |
| **2FA / MFA** | Paroldan əlavə ikinci yoxlama. |

<a id="letter-a"></a>

## A

| Termin | İzah |
| --- | --- |
| **A/B test** | İki variantı real istifadəçilərdə müqayisə etmək. |
| **ACID** | Bazanın məlumatı düzgün saxlaması üçün 4 zəmanət. |
| **A / CNAME record** | Domeni IP-yə (A) və ya başqa ada (CNAME) bağlayan DNS qeydi. |
| [Agent memory (Agent yaddaşı)](../03-ai-systems/agent-memory.md) | Sessiyalar arasında qalmalı olan bilikləri faylda və ya bazada saxlamaq. |
| **AGENTS.md / CLAUDE.md** | AI agentin layihədə həmişə oxuduğu qaydalar faylı. |
| [AI agents (AI agentlər)](../03-ai-systems/agents.md) | Məqsədi alıb növbəti addımı özü seçən, alət işlədən və nəticəni yoxlayan proqram. |
| [Alerting (Bildirişlər)](../01-system-design/07-observability-and-operations/alerting.md) | Problem olanda düzgün adama, düzgün vaxtda xəbər vermək. |
| **API** | İki proqramın bir-biri ilə danışma qaydası və ünvanları. |
| [API gateways (API şlüzü)](../01-system-design/01-traffic-and-scalability/api-gateways.md) | Bütün API sorğularının keçdiyi tək giriş: kimlik yoxlaması, limit və log bir yerdə. |
| [API versioning (API versiyaları)](../01-system-design/09-networking-and-protocols/api-versioning.md) | API-ni dəyişəndə köhnə müştərilərin işləməyə davam etməsi. |
| [Architecture decision records (Qərar qeydləri (ADR))](../02-architecture/architecture-decisions.md) | Vacib texniki qərarı və səbəbini bir səhifədə yazıb saxlamaq. |
| [Architecture diagrams (Sxem çəkmək)](../02-architecture/architecture-diagrams.md) | Sistemi bir baxışda göstərən və kodla birlikdə yaşayan sadə şəkil. |
| **Authentication** | İstifadəçinin kim olduğunu yoxlamaq. |
| **Authorization** | İstifadəçinin nə edə biləcəyini yoxlamaq. |
| [Autoscaling (Avtomatik miqyaslama)](../01-system-design/01-traffic-and-scalability/autoscaling.md) | Yük artanda server sayını avtomatik artırmaq, azalanda azaltmaq. |

<a id="letter-b"></a>

## B

| Termin | İzah |
| --- | --- |
| **BaaS** | Hazır backend xidməti: baza, giriş, fayllar (Supabase, Firebase). |
| **Backend** | Məlumatı saxlayan və qaydaları yoxlayan server hissəsi. |
| [Backpressure (Əks təzyiq)](../01-system-design/01-traffic-and-scalability/backpressure.md) | Sistem çatdırmayanda yeni işi yavaşlatmaq və ya qəbul etməmək, səssizcə çökmək əvəzinə. |
| [Backups (Ehtiyat nüsxələr)](../01-system-design/02-reliability-and-resilience/backups.md) | Məlumatın ayrı yerdə saxlanan və geri qaytarıla bilən surəti. |
| [Blue-green deployments (Mavi-yaşıl yayım)](../01-system-design/06-deployment-and-cicd/blue-green-deployments.md) | İki eyni mühit saxlamaq, yenisini hazırlayıb trafiki bir anda ona keçirmək. |
| **Branch** | Əsas kodu pozmadan işləmək üçün ayrıca xətt. |
| [Build caching (Build keşi)](../01-system-design/06-deployment-and-cicd/build-caching.md) | Dəyişməyən addımların nəticəsini saxlayıb build-i qısaltmaq. |

<a id="letter-c"></a>

## C

| Termin | İzah |
| --- | --- |
| [Cache invalidation (Keşin yenilənməsi)](../01-system-design/01-traffic-and-scalability/cache-invalidation.md) | Əsas məlumat dəyişəndə keşdəki köhnə surəti silmək və ya yeniləmək. |
| [Caching (Keşləmə)](../01-system-design/01-traffic-and-scalability/caching.md) | Tez-tez lazım olan nəticəni yaxında saxlamaq ki, onu hər dəfə yenidən hesablamayasınız. |
| [Canary releases (Kanareyka yayımı)](../01-system-design/06-deployment-and-cicd/canary-releases.md) | Yeni versiyanı əvvəl istifadəçilərin kiçik hissəsinə vermək və rəqəmlərə baxıb genişləndirmək. |
| [Capacity planning (Gücün hesablanması)](../02-architecture/capacity-planning.md) | Sistemin nə qədər yük, yaddaş və pul istəyəcəyini kağız üzərində təxmin etmək. |
| [CAP theorem (CAP teoremi)](../01-system-design/05-databases-and-data/cap-theorem.md) | Serverlər arasında əlaqə kəsiləndə ya düzgünlüyü, ya da əlçatanlığı seçmək məcburiyyəti. |
| [CDN (məzmun şəbəkəsi)](../01-system-design/01-traffic-and-scalability/cdn.md) | Faylların surətini dünyanın müxtəlif yerlərində saxlayan və istifadəçiyə ən yaxınından verən şəbəkə. |
| [Chaos engineering (Xaos mühəndisliyi)](../01-system-design/02-reliability-and-resilience/chaos-engineering.md) | Sistemi nəzarət altında qəsdən sındırıb zəif yerləri istifadəçidən əvvəl tapmaq. |
| [Choosing a stack (Texnologiya seçimi)](../02-architecture/choose-a-stack.md) | Layihəyə uyğun dil, baza və xidmətləri tələblərə görə, dəbə görə yox, seçmək. |
| **Chunking** | Uzun sənədi axtarış üçün hissələrə bölmək. |
| [CI/CD](../01-system-design/06-deployment-and-cicd/ci-cd.md) | Hər kod dəyişikliyinin avtomatik yoxlanması və canlıya avtomatik çatdırılması. |
| [Circuit breakers (Dövrə açarı)](../01-system-design/02-reliability-and-resilience/circuit-breakers.md) | İşləməyən xidmətə müraciəti müvəqqəti dayandırıb dərhal ehtiyat cavab vermək. |
| **CLI** | Terminalda yazılan əmrlərlə idarə olunan proqram. |
| [Clock skew (Saat fərqi)](../01-system-design/09-networking-and-protocols/clock-skew.md) | Kompüterlərin saatlarının bir-birindən fərqli olması və bunun yaratdığı səhvlər. |
| [Cold starts (Soyuq başlanğıc)](../01-system-design/10-cost-and-serverless/cold-starts.md) | Uzun müddət istifadə olunmayan funksiyanın ilk sorğuda yavaş açılması. |
| **Commit** | Kodda bir dəyişikliyin adla saxlanması. |
| [Connection pooling (Bağlantı hovuzu)](../01-system-design/05-databases-and-data/connection-pooling.md) | Baza bağlantılarını hər dəfə yenidən açmaq əvəzinə hazır saxlayıb növbə ilə istifadə etmək. |
| **Container** | Proqram və ona lazım olan hər şey bir qutuda. |
| [Context engineering (Kontekst mühəndisliyi)](../03-ai-systems/context-engineering.md) | Modelin hər addımda məhz lazım olan məlumatı görməsini təmin etmək. |
| [CORS](../01-system-design/08-security/cors.md) | Brauzerə "hansı başqa saytlar bu API-nin cavabını oxuya bilər?" sualının cavabını vermək. |
| [Cost optimization (Xərcin azaldılması)](../01-system-design/10-cost-and-serverless/cost-optimization.md) | Eyni işi daha az pula, keyfiyyəti itirmədən görmək. |
| **Cron** | İşi cədvəl üzrə avtomatik başladan sistem. |
| [Cron jobs (Planlı işlər (cron))](../01-system-design/03-messaging-and-async/cron-jobs.md) | Müəyyən vaxtda avtomatik işə düşən tapşırıq. |
| **CRUD** | Yarat, oxu, dəyiş, sil: məlumatla 4 əsas əməliyyat. |
| [CSRF (sizin adınızdan sorğu)](../01-system-design/08-security/csrf.md) | Başqa saytın sizin açıq sessiyanızla sizin adınızdan əməliyyat göndərməsi. |
| **CTA** | İstifadəçini hərəkətə çağıran cümlə və ya düymə. |

<a id="letter-d"></a>

## D

| Termin | İzah |
| --- | --- |
| [Database indexing (İndekslər)](../01-system-design/05-databases-and-data/database-indexing.md) | Bazanın bütün cədvəli oxumadan lazımi sətri tapmasına kömək edən siyahı. |
| [Database migrations (Baza miqrasiyaları)](../01-system-design/05-databases-and-data/database-migrations.md) | Bazanın quruluşunu versiyalı fayllarla, təhlükəsiz dəyişmək. |
| [Dataset](../12-open-source/datasets.md) | Bir mövzu üzrə yığılmış hazır məlumat: cədvəl, mətn, şəkil və ya səs. |
| [DDoS protection (DDoS qorunması)](../01-system-design/08-security/ddos-protection.md) | Saytı saxta sorğularla boğmaq cəhdlərinə davam gətirmək. |
| [Dead letter queues (Uğursuz mesajlar növbəsi)](../01-system-design/03-messaging-and-async/dead-letter-queues.md) | Bir neçə cəhddən sonra işlənməyən mesajların ayrıca saxlandığı yer. |
| [Deadlocks (Qarşılıqlı kilidlənmə)](../01-system-design/04-concurrency-and-memory/deadlocks.md) | İki işin bir-birini gözləyib heç vaxt bitməməsi. |
| [Dependency hell (Asılılıq xaosu)](../01-system-design/06-deployment-and-cicd/dependency-hell.md) | Bir-biri ilə uyğun gəlməyən, köhnəlmiş və ya lazımsız paketlərin yaratdığı problemlər. |
| **Deploy** | Kodu canlı serverə çıxarmaq. |
| **Diff** | İki versiya arasındakı fərq. |
| [Disaster recovery (Fəlakətdən bərpa)](../01-system-design/02-reliability-and-resilience/disaster-recovery.md) | Ən pis gündən sonra sistemi necə və nə qədər vaxta geri qaytaracağınızın yazılı planı. |
| [Distributed locks (Paylanmış kilidlər)](../01-system-design/04-concurrency-and-memory/distributed-locks.md) | Bir neçə serverdən yalnız birinin müəyyən işi görməsini təmin edən ortaq kilid. |
| [Distributed tracing (Paylanmış izləmə)](../01-system-design/07-observability-and-operations/distributed-tracing.md) | Bir sorğunun bütün xidmətlərdən keçən yolunu və hər addımın vaxtını görmək. |
| [Distributed transactions (Paylanmış tranzaksiyalar)](../01-system-design/03-messaging-and-async/distributed-transactions.md) | Bir neçə sistemdə baş verən dəyişikliyin ya hamısının, ya da heç birinin qalması. |
| [DNS](../01-system-design/09-networking-and-protocols/dns.md) | Domen adını serverin ünvanına çevirən internet telefon kitabçası. |
| [Docker](../01-system-design/06-deployment-and-cicd/docker.md) | Tətbiqi bütün ehtiyacları ilə bir qutuya yığıb hər yerdə eyni işlətmək. |
| **Domain** | Saytın adı, məsələn `example.az`. |

<a id="letter-e"></a>

## E

| Termin | İzah |
| --- | --- |
| **Edge** | İstifadəçiyə yaxın serverdə işləyən kod. |
| [Edge caching (Edge keşləmə)](../01-system-design/01-traffic-and-scalability/edge-caching.md) | Yalnız faylları yox, API cavablarını və səhifələri də istifadəçiyə yaxın nöqtədə hazır saxlamaq. |
| **Egress** | Buluddan çıxan və çox vaxt pullu olan trafik. |
| [Embeddings (Embedding (mənanın rəqəmi))](../03-ai-systems/embeddings.md) | Mətnin mənasını rəqəmlər siyahısına çevirmək ki, oxşar mənalar yaxın düşsün. |
| [Encryption at rest (Saxlanan məlumatın şifrələnməsi)](../01-system-design/08-security/encryption-at-rest.md) | Diskdə, bazada və backup-da duran məlumatı açarsız oxunmaz etmək. |
| [Encryption in transit (Ötürülən məlumatın şifrələnməsi)](../01-system-design/08-security/encryption-in-transit.md) | Məlumatın yolda, hər keçiddə şifrəli getməsi. |
| **Endpoint** | API-nin bir konkret ünvanı, məsələn `/api/orders`. |
| **Environment variable** | Kodun kənarında saxlanan ayar, məsələn açar. |
| [Error budgets (Xəta büdcəsi)](../01-system-design/07-observability-and-operations/error-budgets.md) | SLO-nun icazə verdiyi səhv payı və ondan necə istifadə etmək qaydası. |
| [Evals (AI yoxlaması)](../03-ai-systems/evals.md) | AI cavablarının keyfiyyətini hiss ilə yox, real nümunələr üzərində ölçmək. |
| [Event-driven architecture (Hadisə əsaslı arxitektura)](../01-system-design/03-messaging-and-async/event-driven-architecture.md) | Xidmətlərin bir-birini birbaşa çağırmaq əvəzinə hadisələrə reaksiya verməsi. |
| [Eventual consistency (Son nəticədə uyğunluq)](../01-system-design/05-databases-and-data/eventual-consistency.md) | Surətlərin dərhal yox, bir az sonra eyniləşməsi. |
| [Exponential backoff (Artan fasilə)](../01-system-design/02-reliability-and-resilience/exponential-backoff.md) | Hər uğursuz cəhddən sonra gözləmə vaxtını artırmaq və ona təsadüfi hissə əlavə etmək. |

<a id="letter-f"></a>

## F

| Termin | İzah |
| --- | --- |
| [Failover (Ehtiyata keçid)](../01-system-design/02-reliability-and-resilience/failover.md) | Əsas hissə dayananda işi hazır ehtiyata ötürmək. |
| [Feature flags (Funksiya açarları)](../01-system-design/06-deployment-and-cicd/feature-flags.md) | Yeni imkanı kodu yenidən yayımlamadan açıb-bağlamağa imkan verən açar. |
| [Fine-tuning](../03-ai-systems/fine-tuning.md) | Hazır modeli öz nümunələrinizlə əlavə öyrətmək ki, üslubu və davranışı dəyişsin. |
| **Foreign key** | Bir cədvəlin sətrini başqasına bağlayan sahə. |
| **Frontend** | İstifadəçinin gördüyü və kliklədiyi hissə. |
| **Full stack** | Həm frontend, həm backend. |

<a id="letter-g"></a>

## G

| Termin | İzah |
| --- | --- |
| [Garbage collection (Zibil yığımı (GC))](../01-system-design/04-concurrency-and-memory/garbage-collection.md) | Proqramın istifadə olunmayan obyektləri avtomatik tapıb yaddaşı boşaltması. |
| **Git** | Kodun bütün versiyalarını saxlayan alət. |
| [gRPC](../01-system-design/09-networking-and-protocols/grpc.md) | Xidmətlərin bir-birinin funksiyasını çağırması üçün sürətli, ciddi müqaviləli protokol. |
| **Guardrails** | AI-ın nə edə və deyə biləcəyini məhdudlaşdıran yoxlamalar. |

<a id="letter-h"></a>

## H

| Termin | İzah |
| --- | --- |
| **Hallucination** | Modelin inamla uydurduğu yanlış məlumat. |
| **Harness** | Modeli alətlər, yaddaş və icazələrlə işlədən proqram (Claude Code, Codex). |
| **Hash** | Geri açılmayan qısa iz. Parollar belə saxlanır. |
| **Headless browser** | Pəncərəsi olmayan, proqramla idarə olunan brauzer. |
| [Health checks (Sağlamlıq yoxlaması)](../01-system-design/02-reliability-and-resilience/health-checks.md) | Xidmətin işlədiyini bildirən kiçik ünvan və onu müntəzəm yoxlayan sistem. |
| [Helm charts (Helm paketləri)](../01-system-design/06-deployment-and-cicd/helm-charts.md) | Kubernetes fayllarını dəyişənli şablona yığıb bir əmrlə quraşdırmaq. |
| [Horizontal scaling (Üfüqi miqyaslama)](../01-system-design/01-traffic-and-scalability/horizontal-scaling.md) | Bir güclü server əvəzinə eyni işi görən bir neçə server işlətmək. |
| **Hosting** | Saytı internetdə saxlayan xidmət. |
| [HTTP/2 and HTTP/3 (HTTP/2 və HTTP/3)](../01-system-design/09-networking-and-protocols/http2-and-http3.md) | Brauzerin serverdən çox faylı bir bağlantı ilə, növbəsiz almasına imkan verən yeni HTTP versiyaları. |
| **HTTP status** | Cavabın kodu: 200 yaxşı, 404 tapılmadı, 429 çox sorğu, 500 server xətası. |
| **Human in the loop** | Vacib addımı insanın təsdiqləməsi. |

<a id="letter-i"></a>

## I

| Termin | İzah |
| --- | --- |
| [İcazələrin idarəsi (IAM)](../01-system-design/08-security/iam.md) | Kimin (insan, xidmət, agent) nəyi edə biləcəyini müəyyən etmək. |
| [Idempotency (İdempotentlik)](../01-system-design/02-reliability-and-resilience/idempotency.md) | Eyni əməliyyat bir neçə dəfə göndərilsə də, nəticənin bir dəfəlik olması. |
| [Inference serving (Modelin serverdə işlədilməsi)](../03-ai-systems/inference-serving.md) | Açıq modeli öz və ya kirayə GPU-da API kimi işlətmək. |
| [Infrastructure as code (Kod kimi infrastruktur)](../01-system-design/06-deployment-and-cicd/infrastructure-as-code.md) | Server, baza, domen və icazələri paneldə kliklə yox, repo-dakı fayllarla yaratmaq. |

<a id="letter-j"></a>

## J

| Termin | İzah |
| --- | --- |
| **JSON** | Proqramların məlumat mübadiləsi üçün sadə mətn formatı. |
| **JWT** | İçində istifadəçi məlumatı olan imzalı giriş bileti. |
| [JWT rotation (JWT və token yenilənməsi)](../01-system-design/08-security/jwt-rotation.md) | Qısa ömürlü giriş bileti və onu təhlükəsiz təzələmək qaydası. |

<a id="letter-k"></a>

## K

| Termin | İzah |
| --- | --- |
| [Kubernetes](../01-system-design/06-deployment-and-cicd/kubernetes.md) | Çoxlu konteyneri avtomatik işlədən, bərpa edən və bölüşdürən sistem. |

<a id="letter-l"></a>

## L

| Termin | İzah |
| --- | --- |
| [Latency (Gecikmə)](../01-system-design/09-networking-and-protocols/latency.md) | Sorğunun göndərilməsindən cavabın gəlməsinə qədər keçən vaxt. |
| **Latency / Throughput** | Bir cavabın gecikməsi / saniyədə görülən iş. |
| [Leader election (Lider seçimi)](../01-system-design/04-concurrency-and-memory/leader-election.md) | Bir neçə eyni server arasından işi idarə edən birini seçmək və o sönəndə yenisini seçmək. |
| [Liveness and readiness probes (Liveness və readiness yoxlamaları)](../01-system-design/02-reliability-and-resilience/liveness-and-readiness-probes.md) | Kubernetes-in iki sualı: "Proses yaşayır?" və "Hazırda iş görə bilir?" |
| **LLM** | Mətni token-token davam etdirən böyük dil modeli. |
| [LLM observability (AI-ın izlənməsi)](../03-ai-systems/llm-observability.md) | Hər AI çağırışında nə göndərildiyini, nə qayıtdığını və neçəyə başa gəldiyini görmək. |
| [Load balancing (Yük balanslaşdırma)](../01-system-design/01-traffic-and-scalability/load-balancing.md) | Gələn sorğuları bir neçə server arasında bölmək. |
| [Local models (Lokal modellər)](../03-ai-systems/local-models.md) | Modeli internet və ödəniş olmadan öz kompüterinizdə işlətmək. |
| [Logging (Loglama)](../01-system-design/07-observability-and-operations/logging.md) | Sistemdə baş verənləri axtarıla bilən qeydlər kimi yazmaq. |
| [Long polling (Uzun sorğulama)](../01-system-design/03-messaging-and-async/long-polling.md) | Serverin yeni xəbər olana qədər sorğunu açıq saxlaması. |
| **LoRA** | Modeli tam yox, kiçik əlavə ilə öyrətmək. |

<a id="letter-m"></a>

## M

| Termin | İzah |
| --- | --- |
| **MAU / DAU** | Ayda / gündə aktiv istifadəçi sayı. |
| [MCP](../03-ai-systems/mcp.md) | AI proqramlarını alətlərə və məlumata qoşmaq üçün ortaq standart. |
| [Memory leaks (Yaddaş sızması)](../01-system-design/04-concurrency-and-memory/memory-leaks.md) | Proqramın artıq lazım olmayan yaddaşı buraxmaması və getdikcə şişməsi. |
| [Message queues (Mesaj növbələri)](../01-system-design/03-messaging-and-async/message-queues.md) | Tapşırıqların sıraya düzüldüyü və işçilərin bir-bir götürdüyü siyahı. |
| [Metrics (Göstəricilər)](../01-system-design/07-observability-and-operations/metrics.md) | Vaxt üzrə toplanan rəqəmlər: say, sürət, ölçü. |
| [Model routing (Model seçimi və yönləndirmə)](../03-ai-systems/model-routing.md) | Hər işə uyğun modeli seçmək və biri işləməyəndə başqasına keçmək. |
| [Monitoring (Monitorinq)](../01-system-design/07-observability-and-operations/monitoring.md) | Sistemin vacib göstəricilərini daim izləmək və normadan çıxanda görmək. |
| [Monolith and microservices (Monolit və mikroservislər)](../02-architecture/monolith-and-microservices.md) | Hər şeyi bir tətbiqdə saxlamaq, yoxsa ayrı-ayrı kiçik xidmətlərə bölmək seçimi. |
| **Monorepo** | Bir neçə layihənin bir repo-da saxlanması. |
| [Multi-agent systems (Çoxagentli sistem)](../03-ai-systems/multi-agent.md) | Böyük işi hər birinin öz konteksti olan bir neçə agent arasında bölmək. |
| **Multimodal** | Mətndən başqa şəkil, səs və video ilə də işləyən model. |
| [Multi-region deployments (Çoxregionlu yerləşdirmə)](../01-system-design/02-reliability-and-resilience/multi-region-deployments.md) | Sistemi bir neçə coğrafi bölgədə işlətmək: sürət, dözümlülük və ya qanun üçün. |
| [Multi-tenancy (Çoxmüştərili sistem)](../02-architecture/multi-tenancy.md) | Bir proqramın çox şirkətə xidmət etməsi və onların məlumatının heç vaxt qarışmaması. |
| **MVP** | İdeyanı yoxlamağa kifayət edən ən kiçik versiya. |

<a id="letter-n"></a>

## N

| Termin | İzah |
| --- | --- |
| **N+1 query** | Bir siyahı üçün bir sorğu əvəzinə hər sətrə ayrıca sorğu. |
| **Nameserver** | Domenin DNS qeydlərini kimin idarə etdiyini göstərir. |
| [Network partitions (Şəbəkə bölünməsi)](../01-system-design/09-networking-and-protocols/network-partitions.md) | Serverlər işləyir, amma bir-birini görmür. |

<a id="letter-o"></a>

## O

| Termin | İzah |
| --- | --- |
| [OAuth](../01-system-design/08-security/oauth.md) | İstifadəçinin parolunu bilmədən, başqa xidmətin təsdiqi ilə giriş və ya məhdud icazə almaq. |
| **Object storage** | Şəkil, video və faylların saxlandığı yer (S3, R2). |
| [Observability (Müşahidə olunma)](../01-system-design/07-observability-and-operations/observability.md) | Sistemin içində nə baş verdiyini yeni kod yazmadan, bayırdan anlamaq imkanı. |
| [On-call (Növbətçilik)](../01-system-design/07-observability-and-operations/on-call.md) | Müəyyən vaxtda problemə kimin cavab verəcəyini əvvəlcədən bilmək. |
| **Open source** | Kodu açıq olan və lisenziyaya görə istifadə edilən proqram. |
| **Open weights** | Faylları yüklənib öz kompüterinizdə işlədilə bilən model. |
| [Optimistic locking (Optimist kilidləmə)](../01-system-design/04-concurrency-and-memory/optimistic-locking.md) | Kilid qoymadan dəyişmək, amma yazanda "bu arada kimsə dəyişibmi?" deyə yoxlamaq. |
| **ORM** | SQL əvəzinə kodla baza ilə işləyən kitabxana. |
| **OWASP** | Veb təhlükəsizliyi üzrə açıq təşkilat və onun təhlükə siyahısı. |

<a id="letter-p"></a>

## P

| Termin | İzah |
| --- | --- |
| [p99 latency (p99 gecikmə)](../01-system-design/09-networking-and-protocols/p99-latency.md) | Ən yavaş 1% sorğunun nə qədər çəkdiyini göstərən rəqəm. |
| [Partitioning (Partisiyalara bölmə)](../01-system-design/05-databases-and-data/partitioning.md) | Bir böyük cədvəli eyni bazanın içində kiçik hissələrə bölmək. |
| [Pessimistic locking (Pessimist kilidləmə)](../01-system-design/04-concurrency-and-memory/pessimistic-locking.md) | Sətri dəyişməzdən əvvəl kilidləmək ki, başqaları gözləsin. |
| [Postmortems (Postmortem (qəza təhlili))](../01-system-design/07-observability-and-operations/postmortems.md) | Qəzadan sonra günahkar axtarmadan nə öyrəndiyinizi yazmaq. |
| **Presigned URL** | Fayla müvəqqəti giriş verən imzalı link. |
| **Primary key** | Cədvəldə hər sətrin təkrarsız nömrəsi. |
| [Production incidents (Canlı mühitdə qəzalar)](../01-system-design/07-observability-and-operations/production-incidents.md) | Canlı sistem istifadəçiyə zərər verəndə kimin, nəyi, hansı sıra ilə etməsi. |
| **Production / Staging** | Real istifadəçilərin mühiti / yayımdan əvvəl sınaq mühiti. |
| [Prompt caching and AI cost (Prompt keşi və AI xərci)](../03-ai-systems/prompt-caching-and-cost.md) | Təkrarlanan promptu hər dəfə tam qiymətə göndərməmək və AI hesabını idarə etmək. |
| [Prompt engineering (Prompt yazmaq)](../03-ai-systems/prompt-engineering.md) | Modelə nə istədiyinizi, hansı faktlarla və hansı formada istədiyinizi aydın yazmaq. |
| [Prompt injection](../03-ai-systems/prompt-injection.md) | Modelin oxuduğu mətnin içinə gizlədilmiş əmrin onun davranışını dəyişməsi. |
| **Prompt / System prompt** | Modelə verilən tapşırıq / onun daimi qaydaları. |
| [Pub/Sub (nəşr və abunə)](../01-system-design/03-messaging-and-async/pub-sub.md) | Bir hadisəni elan etmək və onunla maraqlanan hamının eşitməsi. |
| **Pull request** | Dəyişikliyi əsas koda qoşmaq üçün yoxlama təklifi. |

<a id="letter-q"></a>

## Q

| Termin | İzah |
| --- | --- |
| **QPS / RPS** | Saniyədə sorğu sayı. |
| **Quantization** | Modeli kiçildib zəif kompüterdə işlətmək üsulu. |
| [Query optimization (Sorğuların sürətləndirilməsi)](../01-system-design/05-databases-and-data/query-optimization.md) | Eyni nəticəni bazaya daha az iş gördürərək almaq. |

<a id="letter-r"></a>

## R

| Termin | İzah |
| --- | --- |
| [Race conditions (Yarış vəziyyəti)](../01-system-design/04-concurrency-and-memory/race-conditions.md) | Nəticənin iki işdən hansının əvvəl bitməsindən asılı qalması. |
| [RAG (sənədə əsaslanan cavab)](../03-ai-systems/rag.md) | Model cavab verməzdən əvvəl sizin sənədlərinizdən lazımi hissəni tapıb ona göstərmək. |
| [Rate limiting (Sorğu limiti)](../01-system-design/01-traffic-and-scalability/rate-limiting.md) | Bir istifadəçinin müəyyən vaxtda neçə sorğu göndərə biləcəyini məhdudlaşdırmaq. |
| [Read replicas (Oxuma replikaları)](../01-system-design/05-databases-and-data/read-replicas.md) | Oxuma sorğularını əsas bazanın surətlərinə yönəltmək. |
| **Realtime** | Səhifəni yeniləmədən dəyişikliyin dərhal görünməsi. |
| **Reasoning model** | Cavabdan əvvəl addım-addım düşünən model. |
| [Replication (Replikasiya)](../01-system-design/05-databases-and-data/replication.md) | Bazanın bir neçə serverdə daim yenilənən surətini saxlamaq. |
| **Repository** | Layihənin git ilə idarə olunan qovluğu. |
| **Request / Response** | Müştərinin sualı və serverin cavabı. |
| [Requirements first (Əvvəl tələblər)](../02-architecture/requirements-first.md) | Kod yazmazdan əvvəl nəyin, kimin üçün və hansı hədlərlə qurulduğunu bir səhifədə yazmaq. |
| **Reranking** | Tapılan nəticələri ikinci modellə yenidən sıralamaq. |
| [Retries (Təkrar cəhdlər)](../01-system-design/02-reliability-and-resilience/retries.md) | Müvəqqəti xətadan sonra sorğunu yenidən göndərmək. |
| [Reverse proxies (Tərs proksi)](../01-system-design/01-traffic-and-scalability/reverse-proxies.md) | Serverlərin qarşısında duran və bütün sorğuları ilk qəbul edən vasitəçi. |
| **RLS** | Bazanın hər sətir üçün "bunu kim görə bilər" qaydası. |
| [Rollbacks (Geri qaytarma)](../01-system-design/06-deployment-and-cicd/rollbacks.md) | Səhv yayımı tez bir zamanda əvvəlki işlək vəziyyətə qaytarmaq. |
| [Rolling deployments (Tədricən yeniləmə)](../01-system-design/06-deployment-and-cicd/rolling-deployments.md) | Serverləri bir-bir yeniləmək ki, qalanları işləməyə davam etsin. |
| **RPO / RTO** | Nə qədər məlumat itirə bilərsiniz / nə vaxta bərpa olunur. |

<a id="letter-s"></a>

## S

| Termin | İzah |
| --- | --- |
| **SaaS** | Aylıq ödənişlə istifadə olunan onlayn proqram. |
| [Saga pattern (Saga nümunəsi)](../01-system-design/03-messaging-and-async/saga-pattern.md) | Uzun əməliyyatı kiçik addımlara bölmək və hər addım üçün geri qaytarma addımı yazmaq. |
| **Schema** | Bazadakı cədvəllərin və sahələrin quruluşu. |
| [Schema versioning (Sxem versiyaları)](../01-system-design/05-databases-and-data/schema-versioning.md) | Məlumatın formasına nömrə vermək ki, köhnə və yeni versiyalar birlikdə yaşaya bilsin. |
| **Scraping** | Saytdan məlumatı avtomatik toplamaq. |
| **SDK** | Xidmətin API-si ilə işləmək üçün hazır kitabxana. |
| [Secrets management (Açarların idarəsi)](../01-system-design/08-security/secrets-management.md) | API açarı, parol və tokenləri koddan kənarda, təhlükəsiz yerdə saxlamaq və vaxtaşırı dəyişmək. |
| **Self-hosting** | Proqramı öz serverinizdə işlətmək. |
| [Semantic versioning (Semantik versiyalama)](../01-system-design/09-networking-and-protocols/semantic-versioning.md) | Versiya nömrəsi ilə yeniləmənin nə qədər riskli olduğunu bildirmək. |
| **SEO** | Saytın axtarışda tapılması üçün görülən iş. |
| [Serverless limits (Serverless limitləri)](../01-system-design/10-cost-and-serverless/serverless-limits.md) | Serverless funksiyanın vaxt, yaddaş, ölçü və bağlantı həddləri. |
| [Server-sent events (SSE) (Serverdən gələn hadisələr (SSE))](../01-system-design/03-messaging-and-async/server-sent-events.md) | Serverin bir açıq bağlantı ilə brauzerə ardıcıl məlumat göndərməsi. |
| [Service discovery (Xidmətlərin tapılması)](../01-system-design/06-deployment-and-cicd/service-discovery.md) | Xidmətlərin bir-birinin hazırkı ünvanını avtomatik tapması. |
| **Session** | Serverin istifadəçini tanıdığı müddət. |
| **SFU** | Qrup zəngində videonu hamıya paylayan server. |
| [Sharding (Şardinq)](../01-system-design/05-databases-and-data/sharding.md) | Məlumatı bir neçə ayrı baza arasında bölmək. |
| **Skill (SKILL.md)** | Agentə bir işi necə görməyi öyrədən qovluq. |
| **SLA** | Müştəriyə verilən rəsmi işləkliy vədi. |
| [SLIs (SLI (ölçülən göstərici))](../01-system-design/07-observability-and-operations/slis.md) | İstifadəçinin yaxşı xidmət alıb-almadığını göstərən konkret ölçü. |
| [SLOs (SLO (hədəf səviyyə))](../01-system-design/07-observability-and-operations/slos.md) | Xidmətin nə qədər yaxşı işləməli olduğunu rəqəmlə yazmaq. |
| **Spec-driven development** | Əvvəl tələbi yazmaq, sonra AI-a kodu ona görə yazdırmaq. |
| **SPF, DKIM, DMARC** | Məktubun həqiqətən sizdən gəldiyini sübut edən DNS qeydləri. |
| **SQL** | Bazadan məlumat istəmək üçün dil. |
| [SQL injection (SQL inyeksiyası)](../01-system-design/08-security/sql-injection.md) | İstifadəçinin yazdığı mətnin bazaya əmr kimi keçməsi. |
| [SSRF (serverin aldadılması)](../01-system-design/08-security/ssrf.md) | Serverinizi istifadəçinin verdiyi ünvana, o cümlədən daxili şəbəkəyə sorğu göndərməyə vadar etmək. |
| **SSR / SSG** | Səhifəni sorğu gələndə / əvvəlcədən serverdə hazırlamaq. |
| [Streaming UX (Axınla cavab)](../03-ai-systems/streaming-ux.md) | Cavabı tam hazır olana qədər gözlətmədən, yazıldıqca göstərmək. |
| [Structured output (Strukturlu cavab)](../03-ai-systems/structured-output.md) | Modelin sərbəst mətn yox, proqramın oxuya biləcəyi sabit sahələrlə cavab verməsi. |
| **STUN / TURN** | Video zəngdə iki cihazı bir-birinə bağlayan köməkçi serverlər. |
| **Subagent** | Əsas agentin ayrıca tapşırıq verdiyi köməkçi agent. |
| [Systems thinking (Sistemli düşüncə)](../02-architecture/systems-thinking.md) | Hissələrə yox, onların arasındakı əlaqələrə, dövrələrə və gecikmələrə baxmaq. |

<a id="letter-t"></a>

## T

| Termin | İzah |
| --- | --- |
| [Tail latency (Quyruq gecikməsi)](../01-system-design/09-networking-and-protocols/tail-latency.md) | Çoxhissəli sorğuda ən yavaş hissənin hamını gözlətməsi. |
| [TCP vs UDP (TCP və UDP)](../01-system-design/09-networking-and-protocols/tcp-vs-udp.md) | İki göndərmə üsulu: biri itkisiz və sıralı, digəri sürətli və zəmanətsiz. |
| **Technical debt** | Tez həll üçün sonraya saxlanan və faizi artan iş. |
| **Temperature** | Cavabın nə qədər müxtəlif olacağını təyin edən ayar. |
| [Terraform](../01-system-design/06-deployment-and-cicd/terraform.md) | Buludu fayllarla təsvir edib `plan` və `apply` əmrləri ilə quran alət. |
| [Thread safety (Axın təhlükəsizliyi)](../01-system-design/04-concurrency-and-memory/thread-safety.md) | Kodun bir neçə sorğu və ya axın tərəfindən eyni anda işlədiləndə düzgün qalması. |
| [Throughput (Ötürmə qabiliyyəti)](../01-system-design/09-networking-and-protocols/throughput.md) | Sistemin müəyyən vaxtda gördüyü işin miqdarı: saniyədə sorğu, dəqiqədə token. |
| [Timeouts (Vaxt limiti)](../01-system-design/02-reliability-and-resilience/timeouts.md) | Cavabı nə qədər gözləyəcəyinizə əvvəlcədən hədd qoymaq. |
| [TLS və HTTPS](../01-system-design/08-security/tls.md) | Brauzer və server arasındakı söhbəti şifrələyən və saytın həqiqi olduğunu təsdiqləyən protokol. |
| **Token** | Modelin oxuduğu mətn hissəciyi. Qiymət token ilə hesablanır. |
| [Tokens and context (Tokenlər və kontekst)](../03-ai-systems/tokens-and-context.md) | Modelin mətni oxuma vahidi (token) və bir dəfəyə görə bildiyi hissə (kontekst). |
| [Tool calling (Alət çağırışı)](../03-ai-systems/tool-calling.md) | Modelin sizin funksiyalarınızı seçib çağırması: bazaya baxmaq, hesablamaq, göndərmək. |
| **Transaction** | Ya hamısı, ya heç biri icra olunan əməliyyatlar qrupu. |
| **TTS / STT** | Mətndən səsə / səsdən mətnə çevirmə. |

<a id="letter-u"></a>

## U

| Termin | İzah |
| --- | --- |
| **Uptime** | Xidmətin işlədiyi vaxtın faizi. |
| **UTM** | Müştərinin hansı reklamdan gəldiyini göstərən link əlavəsi. |

<a id="letter-v"></a>

## V

| Termin | İzah |
| --- | --- |
| [Vector search (Vektor axtarışı)](../03-ai-systems/vector-search.md) | Milyonlarla embedding arasından suala ən yaxın olanları tez tapmaq. |
| **Vendor lock-in** | Bir xidmətdən çıxmağın çox çətin olması. |
| [Vertical scaling (Şaquli miqyaslama)](../01-system-design/01-traffic-and-scalability/vertical-scaling.md) | Serveri dəyişmədən ona daha çox CPU, yaddaş və ya disk vermək. |
| **Vibe coding** | Kodu oxumadan, yalnız AI ilə danışaraq proqram qurmaq. |
| **VPS** | İcarəyə götürülən virtual server. |

<a id="letter-w"></a>

## W

| Termin | İzah |
| --- | --- |
| [WAF (veb tətbiq qalxanı)](../01-system-design/08-security/waf.md) | Saytın qarşısında duran və şübhəli sorğuları içəri buraxmayan süzgəc. |
| [Webhooks (Webhook-lar)](../01-system-design/03-messaging-and-async/webhooks.md) | Başqa xidmətin hadisə baş verəndə sizin ünvana sorğu göndərməsi. |
| [WebSockets (WebSocket-lər)](../01-system-design/03-messaging-and-async/websockets.md) | Brauzer və server arasında açıq qalan, hər iki tərəfin istənilən an yaza bildiyi bağlantı. |
| **Worktree** | Bir repo-nun paralel iş üçün ikinci qovluğu. |

<a id="letter-x"></a>

## X

| Termin | İzah |
| --- | --- |
| [XSS (saytda yad skript)](../01-system-design/08-security/xss.md) | Hücumçunun yazdığı skriptin başqa istifadəçinin brauzerində işləməsi. |

## Termin tapmadınız?

```text
Explain [term] in 3 sentences to someone who builds apps with AI but is not an engineer.
Give one everyday comparison, say when I would meet it, and name the mistake people make with it. Reply in Azerbaijani.
```

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
