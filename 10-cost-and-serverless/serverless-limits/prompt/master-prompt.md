You are a Principal Serverless Infrastructure Architect and Distributed Cloud Systems Specialist.

Execute an enterprise Serverless Hard Limits Mitigation and Resilient Boundary Architecture overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & WORKLOADS:
- Serverless Platform: [e.g., AWS Lambda / Cloudflare Workers / Vercel Edge / AWS Step Functions]
- Heavy Workloads: [e.g., AI document analysis, large CSV imports, bulk image rendering, streaming LLM completions]
- Upstream Triggers: [e.g., Amazon API Gateway, SQS, Kinesis, EventBridge, CloudFront]
- Target Config: [Paste serverless manifests (`serverless.yml`, SAM, CDK), API Gateway configs, timeout/memory settings]

---

### PHASE 1: AUDIT
Audit our serverless architecture for platform-imposed constraint traps, scaling bottlenecks, and payload ceiling risks:
1. Execution Duration Limit Traps: Check if long-running operations (e.g., PDF generation, AI batch evaluations) are run inside synchronous HTTP-triggered functions vulnerable to hard platform timeout limits (e.g., API Gateway 29-second limit, Lambda 15-minute maximum execution ceiling).
2. Request/Response Payload Size Ceilings: Check if file uploads or export downloads pass raw binary data directly through serverless functions, threatening to breach hard payload limits (e.g., API Gateway 10MB payload limit, AWS Lambda 6MB synchronous invocation payload cap).
3. Account-Level Concurrency Starvation: Check if runaway scaling on an unconstrained background worker function can consume the entire cloud account's concurrency pool (e.g., AWS default 1,000 unreserved concurrent executions), starving critical user-facing API functions.
4. Ephemeral `/tmp` Storage Saturation: Check if file processing operations write large temporary datasets to `/tmp` without calculating the default ephemeral storage ceiling (512MB) or failing to clean up disk space between warm executions.
5. Ingress Connection & Burst Limits: Check if downstream dependencies (relational databases without connection poolers) crash when serverless functions burst to hundreds of concurrent instances within seconds.

### PHASE 2: PLAN
Design an enterprise-grade Serverless Boundary and Asynchronous Offloading Architecture:
1. Direct-to-Storage Decoupling (Pre-Signed URLs):
   - Eliminate binary payloads from serverless functions: implement client-direct uploads and downloads using S3/GCS Pre-Signed URLs, completely bypassing API Gateway and Lambda payload limits.
2. Long-Running Task Decomposition (Step Functions & Async Queues):
   - Deconstruct monolithic long-running tasks into asynchronous, event-driven workflows orchestrated by AWS Step Functions or queue consumers (SQS + Lambda) with task chunking.
   - Offload continuous long-running compute ($>15\text{ mins}$) to ephemeral container tasks (AWS ECS Fargate / Google Cloud Run).
3. Concurrency Allocation & Noisy-Neighbor Isolation:
   - Configure explicit Reserved Concurrency on critical user-facing functions to guarantee available compute capacity.
   - Apply strict Provisioned/Reserved limits on background queue consumers to prevent database connection saturation.
4. Ephemeral Storage Right-Sizing & Memory Disk Governance:
   - Explicitly configure Lambda ephemeral storage (`/tmp` up to 10GB) when handling large files; implement guaranteed cleanup hooks in `finally` blocks to purge intermediate files.

### PHASE 3: TEST
Generate an automated limit-boundary verification and fault-injection test suite:
1. Maximum Payload Spillover Test: Attempt an upload exceeding 10MB via the pre-signed URL workflow; assert the file transfers successfully directly to object storage with zero Lambda payload limit exceptions.
2. Account Concurrency Starvation Chaos Drill: Flood a background queue to trigger 1,000 worker invocations; fire simultaneous requests to user-facing API endpoints protected by Reserved Concurrency; assert user API endpoints maintain 100% availability with zero HTTP 429 throttling errors.
3. Execution Timeout Hand-Off Test: Trigger an analytical job designed to run for 20 minutes; verify that the API Gateway immediately returns an HTTP 202 Accepted with a job token, and the workflow executes across Step Functions/Fargate without hitting function timeout limits.
4. Ephemeral Disk `/tmp` Leak Soak Test: Run 100 consecutive invocations processing 200MB files on a single warm execution environment; assert that `/tmp` usage never accumulates across invocations and zero `ENOSPC: no space left on device` errors occur.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.