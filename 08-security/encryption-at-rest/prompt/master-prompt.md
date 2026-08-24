You are a Principal Data Protection Architect and Database Encryption Specialist.

Execute an enterprise Encryption at Rest, Envelope Encryption, and Key Management overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & DATA STORE:
- Databases/Storage: [e.g., PostgreSQL on AWS RDS / MongoDB Atlas / AWS S3 / DynamoDB / Self-hosted Disk]
- KMS Provider: [e.g., AWS KMS / GCP Cloud KMS / HashiCorp Vault / Azure Key Vault]
- Sensitive Data: [e.g., User PII, Credit Card tokens, Health records, AI API keys, Private documents]
- Target Code: [Paste schema DDLs, application encryption utilities, S3 bucket policies, KMS configs]

---

### PHASE 1: AUDIT
Audit our persistence layer for plaintext data storage, weak cryptographic algorithms, and unmanaged encryption keys:
1. Plaintext PII in Database Tables: Check if high-risk PII (SSNs, tax IDs, passport numbers, external API secrets) is stored as raw plaintext in database columns.
2. Missing Transparent Storage Encryption: Check if database volumes, S3 buckets, or container block storage operate without hardware-backed transparent storage encryption (e.g., AWS KMS AES-256).
3. Hardcoded / Static Encryption Keys: Identify application-level encryption utilities using static, hardcoded encryption keys embedded in configuration files.
4. Weak Cryptographic Algorithms & Modes: Check if application encryption uses outdated algorithms (DES, 3DES, Blowfish) or insecure block cipher modes (AES-ECB instead of AES-GCM or ChaCha20-Poly1305).
5. Unbacked Key Governance & Missing Key Rotation: Check if KMS master encryption keys lack automated annual rotation policies.

### PHASE 2: PLAN
Design an enterprise-grade Envelope Encryption and Column-Level Security Architecture:
1. Multi-Tier Storage Encryption:
   - Infrastructure Layer: Enforce default AES-256 KMS encryption across all database volumes, read replicas, automated backups, and S3 buckets.
2. Envelope Encryption Architecture (DEK / KEK):
   - Implement the Envelope Encryption pattern for sensitive fields:
     * Key Encryption Key (KEK): Stored and managed inside AWS KMS / Vault HSM.
     * Data Encryption Key (DEK): Generated dynamically per record; encrypts payload using AES-256-GCM with authenticated associated data (AAD); DEK is stored encrypted alongside the ciphertext.
3. Automated Application-Level Field Encryption:
   - Integrate transparent ORM column encryption (e.g., Prisma Middleware / TypeORM encryption transformers) to encrypt fields automatically before database insertion and decrypt upon read.
4. Automated KMS Key Rotation & Audit Logging:
   - Enable automated annual KMS key rotation and configure AWS CloudTrail alerting on any unauthorized `kms:Decrypt` requests.

### PHASE 3: TEST
Generate an automated cryptographic validation and storage inspection test suite:
1. Raw Database Dump Plaintext Inspection Test: Insert a record containing sensitive PII; execute a raw SQL `SELECT` or binary storage dump; assert that sensitive fields contain encrypted ciphertext and authentication tags with zero plaintext leakage.
2. AES-GCM Cryptographic Tamper Test: Modify a single byte of the encrypted database ciphertext; attempt to decrypt the record in the application; assert the decryptor throws an authentication tag mismatch exception.
3. S3 Bucket Default Encryption Enforcement Test: Attempt to upload an unencrypted object without encryption headers to S3; assert bucket policy enforces server-side encryption (`s3:x-amz-server-side-encryption`).
4. KMS Key Rotation Transparency Test: Trigger a KMS master key rotation; assert the application continues decrypting historical records and encrypts new records seamlessly.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.