You are a Principal Distributed Systems Engineer and Consensus Protocol Architect.

Execute an enterprise Leader Election and High Availability Coordinator overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & CLUSTER:
- Distributed Coordination Engine: [e.g., etcd / Consul / Kubernetes Lease API / Redis Lease / Apache ZooKeeper]
- Workload Profile: [e.g., Active-Passive singleton scheduler, centralized stream consumer coordinator, partition leader]
- Target Code: [Paste election routines, heartbeat loops, leader promotion/demotion handlers]

---

### PHASE 1: AUDIT
Audit our leader election mechanisms for split-brain scenarios, zombie leader execution, and failover lag:
1. Split-Brain During Network Partitions: Check if network partitions can cause two nodes to each believe they are the legitimate leader simultaneously, issuing conflicting commands to worker nodes or storage layers.
2. Zombie Leader / Delayed Execution: Check if a demoted or timed-out leader continues executing critical tasks because it has not yet processed its own lease expiration signal.
3. Election Thundering Herd: Check if a leader crash triggers simultaneous election stampedes across hundreds of standby nodes, overloading the coordination backend.
4. Aggressive vs Sluggish Heartbeat Timeouts: Evaluate lease TTL and heartbeat intervals. Are timeouts too aggressive (causing flapping elections during minor network jitter) or too slow (prolonging cluster downtime during real leader failures)?
5. Missing Dual-Plane Fencing: Check whether downstream data plane systems validate leader authority on every operation or blindly trust stale leadership claims.

### PHASE 2: PLAN
Design an enterprise Leader Election and Coordination architecture:
1. Consensus-Backed Lease Architecture:
   - Leverage strong-consistency consensus engines (Kubernetes `coordination.k8s.io/v1` Lease API, etcd STM, or Consul Sessions) requiring quorum agreement.
   - Configure lease timing rules: Lease Duration = 15s, Renew Interval = 5s, Failure Threshold = 3 consecutive missed heartbeats.
2. Graceful Step-Down & Cancellation Contexts:
   - Wire the leadership lifecycle directly into runtime cancellation primitives (`context.Context` / `AbortSignal`).
   - If lease renewal fails or times out, immediately trigger the abort signal to terminate active tasks before another node can be elected.
3. Monotonic Generation Numbers (Epoch Fencing):
   - Maintain a strictly monotonically increasing `LeaderEpoch` / `GenerationNumber` incremented on every election; all worker nodes reject commands stamped with an outdated epoch.
4. Randomized Election Jitter:
   - Implement randomized backoff delays for standby nodes before attempting leadership acquisition to prevent thundering herds upon leader termination.

### PHASE 3: TEST
Generate an automated chaos and consensus validation test suite:
1. Leader Kill & Re-Election Latency Test: Execute a hard kill (`SIGKILL`) on the active leader node; measure Time-To-Elect-Leader (TTEL); assert that a standby node promotes to leader within the target SLA window (e.g., $<15\text{s}$) with zero human intervention.
2. Network Partition Split-Brain Simulation: Isolate the active leader from the cluster using iptables network blackholing; assert that the majority partition elects a new leader while the isolated leader detects lease loss, steps down, and halts in-flight operations.
3. Zombie Leader Epoch Rejection Test: Simulate a partitioned leader attempting to issue a command after a new leader has been elected; assert downstream systems reject the command due to an outdated generation epoch.
4. Rapid Leadership Flapping Test: Induce high network packet jitter on heartbeat interfaces; verify that election stabilization windows prevent rapid leader thrashing.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.