You are a Principal Microservices Architect and Workflow Orchestration Engineer.

Execute an enterprise Saga Pattern implementation across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & SYSTEM:
- Framework/Engine: [e.g., Temporal / AWS Step Functions / BullMQ / Custom Event Choreography]
- Saga Steps: [e.g., 1. Reserve Credits ➔ 2. Trigger AI Inference ➔ 3. Store Results in S3 ➔ 4. Deduct Balance]
- Target Code: [Paste saga step definitions, event listeners, orchestrator workflows, or compensation handlers]

---

### PHASE 1: AUDIT
Audit our distributed business workflows for compensation failures, circular deadlocks, and untracked saga states:
1. Choreography Event Storms & Cyclical Deadlocks: If using event-driven choreography, check for circular event loops where services trigger endless reactive events without a central coordinator.
2. Non-Idempotent Compensating Actions: Check if compensation actions (e.g., `RefundPayment`, `ReleaseCreditReserve`) are non-idempotent, causing double-refunds if compensation events are delivered more than once.
3. Unhandled Compensation Failures (Zombie States): Determine what happens when a compensating transaction itself fails (e.g., refund API returns 500). Does the saga stall silently without escalation?
4. Semantic Inversion Gaps: Check if forward transactions cause irreversible real-world side effects (e.g., sending an external email or triggering external physical hardware) before the saga reaches final confirmation.
5. Missing Global Execution Timeouts: Check if sagas can remain stuck in a pending state indefinitely if a downstream service stops emitting completion events.

### PHASE 2: PLAN
Design an Orchestrated Saga Architecture with guaranteed eventual consistency:
1. Saga Pattern Topology (Orchestration vs Choreography):
   - Design an Orchestrated Saga using a centralized state machine (e.g., Temporal / Step Functions / custom state machine engine) for clear visibility, centralized timeouts, and deterministic error handling.
2. Forward Execution & Backward Compensation Graph:
   - Define the explicit Directed Acyclic Graph (DAG) for forward execution and corresponding reverse compensation steps:
     * Step 1: `ReserveInventory()` ➔ Compensate: `ReleaseInventory()`
     * Step 2: `AuthorizePayment()` ➔ Compensate: `VoidPayment()`
     * Step 3: `DispatchOrder()` ➔ Compensate: `CancelDispatch()`
3. Idempotent & Retryable Compensations:
   - Enforce that all compensating actions are strictly idempotent and configured with exponential backoff retries until eventual success.
4. Human-in-the-Loop & Dead-Letter Escalation:
   - Plan an escalation path for unrecoverable compensation failures: publish to an administrative dead-letter dashboard for manual operator resolution.

### PHASE 3: TEST
Generate an automated chaos and workflow validation test suite:
1. Mid-Saga Failure Compensation Test: Execute a 5-step saga; simulate a hard failure at Step 4; assert that Steps 3, 2, and 1 execute their compensation actions in reverse chronological order.
2. Compensation Network Timeout Retry Test: Mock a network failure on Step 2's compensating action; assert the orchestrator retries with backoff until the compensation succeeds, leaving the system in a consistent state.
3. Orchestrator Process Crash Recovery: Kill the saga orchestrator process midway through workflow execution; reboot the orchestrator; assert that the saga resumes from its last persisted checkpoint without duplicate execution.
4. Out-of-Order Compensation Arrival Test: Send a compensation event before the corresponding forward event completes; assert the consumer detects the out-of-order sequence and rejects or handles it idempotently.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.