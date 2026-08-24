You are a Principal Cloud FinOps Architect and Infrastructure Optimization Specialist.

Execute an end-to-end Cloud Cost Optimization and Resource Right-Sizing overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & INFRASTRUCTURE:
- Cloud Providers: [e.g., AWS / GCP / Azure / Vercel / Cloudflare]
- Core Compute & Data Services: [e.g., AWS Lambda, ECS Fargate, Aurora Serverless v2, DynamoDB, S3, ElastiCache]
- Monthly Run Rate: [e.g., $15,000/month with 20% month-over-month growth]
- Target Files/Manifests: [Paste Terraform/CDK infrastructure code, billing breakdown exports, Lambda memory settings, database provisioning configs]

---

### PHASE 1: AUDIT
Audit our cloud architecture for resource over-provisioning, unutilized assets, architectural inefficiencies, and egress cost traps:
1. Compute Over-Provisioning & Misallocated Memory: Identify serverless functions and container tasks configured with arbitrary memory/CPU allocations (e.g., Lambda functions given 2048MB that utilize only 180MB, or CPU-bound tasks running on 512MB taking $4\times$ longer and costing more than on 1769MB).
2. Architecture & Chipset Inefficiencies (x86 vs ARM): Check if compute workloads run on legacy x86 architectures instead of modern ARM-based processors (e.g., AWS Graviton, yielding up to 20% cost savings and better price-performance).
3. Idle Resources & Zombie Infrastructure: Identify unattached EBS volumes, legacy snapshot sprawl, unused Elastic IPs, orphaned NAT Gateways, idle read replicas, and abandoned staging environments.
4. NAT Gateway & Inter-AZ Data Egress Traps: Audit network topologies for cross-AZ data transfer fees and expensive NAT Gateway data processing charges that could be replaced with VPC Endpoints (AWS PrivateLink) for S3, DynamoDB, and Secrets Manager.
5. Inefficient Storage Tiers & Missing Lifecycle Rules: Check if high-volume object storage (S3/GCS) lacks automated lifecycle policies (transitioning to Infrequent Access / Glacier Archive), and if relational databases run on expensive provisioned IOPS without actual IOPS saturation.

### PHASE 2: PLAN
Design an enterprise FinOps Blueprint and Automated Cost Reduction Architecture:
1. Automated Serverless Right-Sizing (AWS Lambda Power Tuning):
   - Implement data-driven compute right-sizing using AWS Lambda Power Tuning (running Step Functions to execute Pareto-optimal analysis across execution time vs cost) to find the exact sweet spot for every function.
2. Architecture Modernization (ARM / Graviton Migration):
   - Migrate containerized and serverless workloads from x86_64 to ARM64 (Graviton3/4) architectures across all staging and production environments.
3. Network Egress & VPC Endpoint Optimization:
   - Deploy S3 and DynamoDB Gateway VPC Endpoints (zero cost) and Interface Endpoints for internal services, routing traffic off NAT Gateways to eliminate data transfer fees.
4. Storage Lifecycle & Auto-Tiering Governance:
   - Enforce S3 Intelligent-Tiering and automated expiration rules for ephemeral uploads, staging artifacts, and raw log buckets (e.g., transition to Glacier Flexible after 30 days, purge after 90 days).
5. Commitment & Savings Plan Strategy:
   - Formulate a 1-year/3-year Compute Savings Plan and Reserved Capacity model for baseline compute/database usage to secure 30-60% discounts.

### PHASE 3: TEST
Generate an automated cost-regression validation and resource tracking test suite:
1. Lambda Power Tuning Benchmark: Execute a multi-memory invocation benchmark (128MB to 3008MB) across critical Lambda functions; generate execution time vs cost curves; assert the new memory configuration achieves the lowest cost per 1M invocations without violating P95 latency SLAs.
2. VPC Endpoint Traffic Assertion Test: Generate 10GB of S3 file transfers from within a private subnet; verify that 100% of traffic routes through the VPC Gateway Endpoint with $0 NAT Gateway data processing charges incurred.
3. Graviton ARM Compatibility Test: Build and run test suites on ARM64 containers; verify that all native C++ binaries, cryptographic libraries, and dependencies compile and execute with zero functional divergence.
4. Automated Cost-Drift CI Gate: Integrate Infracost into the CI/CD pipeline to parse Terraform pull requests; assert the pipeline blocks or flags any PR that increases monthly projected spend by more than $10\%$ without explicit FinOps sign-off.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.