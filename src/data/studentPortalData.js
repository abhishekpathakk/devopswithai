export const PORTAL_TRACKS = [
  'DevOps & Cloud',
  'Kubernetes & SRE',
  'AI & MLOps',
];

export const LEADERBOARD_STUDENTS = [
  {
    id: 'stu_lb_01',
    name: 'Aarav Mehta',
    handle: '@aarav.sre',
    cohort: 'Cohort 14 · Bengaluru',
    track: 'Kubernetes & SRE',
    score: 1390,
    labsCompleted: 3,
    questionsPracticed: 14,
    streakDays: 29,
    readinessTier: 'Principal-Ready',
  },
  {
    id: 'stu_lb_02',
    name: 'Priya Nair',
    handle: '@priya.cloud',
    cohort: 'Cohort 14 · Hyderabad',
    track: 'DevOps & Cloud',
    score: 1315,
    labsCompleted: 3,
    questionsPracticed: 13,
    streakDays: 24,
    readinessTier: 'Offer-Ready',
  },
  {
    id: 'stu_lb_03',
    name: 'Rohan Kulkarni',
    handle: '@rohan.mlops',
    cohort: 'Cohort 14 · Pune',
    track: 'AI & MLOps',
    score: 1245,
    labsCompleted: 3,
    questionsPracticed: 11,
    streakDays: 21,
    readinessTier: 'Offer-Ready',
  },
  {
    id: 'stu_lb_04',
    name: 'Sneha Iyer',
    handle: '@sneha.k8s',
    cohort: 'Cohort 14 · Chennai',
    track: 'Kubernetes & SRE',
    score: 1180,
    labsCompleted: 2,
    questionsPracticed: 12,
    streakDays: 18,
    readinessTier: 'Offer-Ready',
  },
  {
    id: 'stu_lb_05',
    name: 'Vikramaditya Rao',
    handle: '@vikram.tf',
    cohort: 'Cohort 13 · Bengaluru',
    track: 'DevOps & Cloud',
    score: 1105,
    labsCompleted: 2,
    questionsPracticed: 10,
    streakDays: 16,
    readinessTier: 'Interview-Ready',
  },
  {
    id: 'stu_lb_06',
    name: 'Ananya Deshmukh',
    handle: '@ananya.obs',
    cohort: 'Cohort 14 · Mumbai',
    track: 'Kubernetes & SRE',
    score: 1040,
    labsCompleted: 2,
    questionsPracticed: 9,
    streakDays: 15,
    readinessTier: 'Interview-Ready',
  },
  {
    id: 'stu_lb_07',
    name: 'Kabir Sharma',
    handle: '@kabir.gpu',
    cohort: 'Cohort 14 · Gurugram',
    track: 'AI & MLOps',
    score: 975,
    labsCompleted: 2,
    questionsPracticed: 8,
    streakDays: 12,
    readinessTier: 'Interview-Ready',
  },
  {
    id: 'stu_lb_08',
    name: 'Divya Krishnan',
    handle: '@divya.cicd',
    cohort: 'Cohort 13 · Kochi',
    track: 'DevOps & Cloud',
    score: 910,
    labsCompleted: 1,
    questionsPracticed: 9,
    streakDays: 11,
    readinessTier: 'Interview-Ready',
  },
  {
    id: 'stu_lb_09',
    name: 'Siddharth Verma',
    handle: '@sid.netops',
    cohort: 'Cohort 14 · Noida',
    track: 'Kubernetes & SRE',
    score: 845,
    labsCompleted: 1,
    questionsPracticed: 7,
    streakDays: 9,
    readinessTier: 'Sprint-Active',
  },
  {
    id: 'stu_lb_10',
    name: 'Meera Joshi',
    handle: '@meera.iac',
    cohort: 'Cohort 14 · Pune',
    track: 'DevOps & Cloud',
    score: 780,
    labsCompleted: 1,
    questionsPracticed: 6,
    streakDays: 8,
    readinessTier: 'Sprint-Active',
  },
  {
    id: 'stu_lb_11',
    name: 'Arjun Malhotra',
    handle: '@arjun.llmops',
    cohort: 'Cohort 14 · Bengaluru',
    track: 'AI & MLOps',
    score: 710,
    labsCompleted: 0,
    questionsPracticed: 6,
    streakDays: 6,
    readinessTier: 'Building-Momentum',
  },
  {
    id: 'stu_lb_12',
    name: 'Neha Choudhary',
    handle: '@neha.platform',
    cohort: 'Cohort 14 · Jaipur',
    track: 'DevOps & Cloud',
    score: 640,
    labsCompleted: 0,
    questionsPracticed: 4,
    streakDays: 5,
    readinessTier: 'Building-Momentum',
  },
];

export const INTERVIEW_QUESTIONS = [
  {
    id: 'q-aws-eks-502',
    company: 'Amazon (AWS)',
    role: 'Cloud Support / DevOps Engineer II',
    askedDate: '2026-02',
    topic: 'Kubernetes',
    difficulty: 'Production-Hard',
    title: 'Zero-downtime ALB + EKS rolling updates without 502 spikes',
    prompt:
      'During rolling deployments on EKS behind an AWS ALB TargetGroup (IP mode), clients observe intermittent HTTP 502 Bad Gateway errors for 10–15 seconds. Walk through the exact packet/endpoint lifecycle and how you eliminate the 502 window.',
    evaluationPoints: [
      'Identify race condition between kube-controller-manager Pod termination and ALB target deregistration.',
      'Explain Pod readinessProbe failure vs. preStop lifecycle hook delay (e.g., sleep 15) before SIGTERM.',
      'Configure terminationGracePeriodSeconds > preStop + in-flight request drain duration.',
      'Tune ALB deregistration_delay.timeout_seconds and app keep-alive idle timeouts.',
    ],
    referenceAnswer:
      'In IP-mode TargetGroups, the AWS Load Balancer Controller removes terminating Pod IPs asynchronously while kubelet immediately sends SIGTERM. Add a preStop hook (`sleep 15`) so the Pod stays listening while readiness fails and ALB drains endpoints, set `terminationGracePeriodSeconds` >= 45s, enable Pod Readiness Gates on the namespace, and ensure app HTTP keep-alive exceeds ALB idle timeout (e.g., 65s vs 60s).',
    crackPlanPhaseId: 'phase-2',
  },
  {
    id: 'q-gcp-gke-oom',
    company: 'Google Cloud',
    role: 'Site Reliability Engineer',
    askedDate: '2026-02',
    topic: 'Kubernetes',
    difficulty: 'Intermediate',
    title: 'Diagnosing cgroup v2 OOMKilled vs. JVM/Go heap pressure',
    prompt:
      'A Go microservice pod on GKE repeatedly restarts with Exit Code 137 (OOMKilled) even though Go pprof heap profiles show only 180 MiB allocated against a 512 MiB memory limit. What else consumes cgroup memory and how do you isolate it?',
    evaluationPoints: [
      'Distinguish RSS/anon memory, page cache, Go runtime unreturned OS pages (GOMEMLIMIT), and tmpfs/emptyDir.',
      'Inspect `kubectl describe pod`, `kubectl top pod`, and node `dmesg` / `memory.events` cgroup stats.',
      'Set `GOMEMLIMIT` (~85% of container memory limit) and check memory-backed `emptyDir` volumes.',
      'Verify sidecar containers sharing pod/node pressure or bursty mmap allocations.',
    ],
    referenceAnswer:
      'Container memory limits count anonymous RSS + page cache + memory-backed `emptyDir` (`medium: Memory`). In Go, the GC targets 2x live heap unless `GOMEMLIMIT` is set (e.g., `420MiB` for a `512Mi` limit), allowing spikes before GC triggers. Inspect `memory.stat` (`anon` vs `file` vs `shmem`) and node `dmesg -T | grep -i oom` to separate container OOM from node-level eviction.',
    crackPlanPhaseId: 'phase-2',
  },
  {
    id: 'q-flipkart-argocd',
    company: 'Flipkart',
    role: 'Senior Platform Engineer',
    askedDate: '2026-01',
    topic: 'CI/CD & GitOps',
    difficulty: 'Production-Hard',
    title: 'Multi-cluster ArgoCD progressive delivery with automated rollback',
    prompt:
      'Design a GitOps deployment pipeline across 3 regional Kubernetes clusters for Big Billion Days traffic. How do you prevent a bad Helm value commit from taking down all 3 clusters simultaneously?',
    evaluationPoints: [
      'Separate CI image build/signing from CD GitOps repo with immutable SHA image tags.',
      'Use ArgoCD ApplicationSets with progressive sync waves (canary cluster -> 20% -> 100%).',
      'Integrate Argo Rollouts AnalysisTemplates querying Prometheus error-rate & p99 latency SLOs.',
      'Enforce Git branch protection, automated PR drift checks, and signed commits.',
    ],
    referenceAnswer:
      'Decouple CI (build, SBOM, Trivy scan, Cosign sign, push immutable digest) from CD (GitOps repo PR). Use an ArgoCD ApplicationSet with `rollingSync` ordering: stage -> canary prod cluster -> remaining prod clusters gated by manual/SLO approval. Pair with Argo Rollouts `AnalysisTemplate` evaluating 5xx rate and p99 latency in Prometheus every 60s to auto-abort and rollback before advancing.',
    crackPlanPhaseId: 'phase-3',
  },
  {
    id: 'q-razorpay-tf-state',
    company: 'Razorpay',
    role: 'Infrastructure & Cloud Security Engineer',
    askedDate: '2026-02',
    topic: 'Terraform & IaC',
    difficulty: 'Intermediate',
    title: 'Preventing Terraform state drift and concurrent lock corruption',
    prompt:
      'Multiple squads modify shared AWS VPC and IAM Terraform modules in one monorepo. Yesterday an engineer ran `terraform apply` from a laptop and broke state locking. How do you re-architect this safely?',
    evaluationPoints: [
      'Split monolithic state by blast radius & lifecycle (network, EKS base, app RDS) via small root modules.',
      'Enforce remote S3 state with versioning, KMS encryption, and native S3/DynamoDB state locking.',
      'Block local applies via IAM conditions; require CI/CD OIDC role + Atlantis/GitHub Actions plan-on-PR.',
      'Run scheduled drift-detection jobs (`terraform plan -detailed-exitcode`) alerting to Slack.',
    ],
    referenceAnswer:
      'Decompose the state into layered workspaces (foundation VPC -> platform EKS -> service-owned RDS). Restrict the Terraform execution IAM role to GitHub Actions OIDC (`sts:AssumeRoleWithWebIdentity`) so laptops only get read-only plan access. Enable S3 state versioning + locking, run `terraform plan` on every PR with OPA/Conftest policy checks, and run nightly drift scans.',
    crackPlanPhaseId: 'phase-3',
  },
  {
    id: 'q-atlassian-incident',
    company: 'Atlassian',
    role: 'Production SRE',
    askedDate: '2026-01',
    topic: 'Observability & Incident',
    difficulty: 'Production-Hard',
    title: 'Debugging a multi-tenant p99 latency spike with flat CPU metrics',
    prompt:
      'At 10:15 UTC, p99 latency on your Jira issue API jumps from 180ms to 4.2s while pod CPU stays at 30% and error rate is 0%. Walk through your first 15 minutes of triage using logs, metrics, and traces.',
    evaluationPoints: [
      'Check distributed trace spans (OpenTelemetry) to isolate queue wait vs. DB lock vs. external dependency.',
      'Inspect connection pool saturation (DB/HTTP pool exhausted -> threads blocked, CPU stays low).',
      'Look for noisy-neighbor tenant skew in structured logs / exemplar traces and check DNS/NAT conntrack.',
      'Mitigate first (shed load / rate-limit offending tenant / scale pool safely) before deep root cause.',
    ],
    referenceAnswer:
      'Low CPU + high p99 points to I/O wait, thread/goroutine pool exhaustion, or lock contention. Open distributed traces filtered by `duration > 2s` to see which span dominates—e.g. `db.pool.acquire` wait time. Cross-check Hikari/pgbouncer active-vs-pending metrics, PostgreSQL `pg_stat_activity` locks, and tenant ID cardinality. Apply per-tenant rate limits or circuit-breaking to restore SLOs before patching the slow query.',
    crackPlanPhaseId: 'phase-4',
  },
  {
    id: 'q-uber-linux-ephemeral',
    company: 'Uber',
    role: 'Systems / SRE Engineer',
    askedDate: '2026-02',
    topic: 'Linux & Networking',
    difficulty: 'Production-Hard',
    title: 'Ephemeral port exhaustion and TIME_WAIT storms on NAT/Ingress proxies',
    prompt:
      'An Envoy edge proxy opens thousands of short-lived connections per second to an internal backend service and suddenly begins failing with `EADDRNOTAVAIL`. Explain why and how you fix it at both kernel and app layers.',
    evaluationPoints: [
      'Explain the 4-tuple uniqueness constraint and `net.ipv4.ip_local_port_range` (~28k ports default).',
      'Identify `TIME_WAIT` accumulation when the proxy initiates active close without connection pooling.',
      'Fix at app layer first: enable HTTP/1.1 keep-alive / HTTP/2 multiplexing and upstream connection pools.',
      'Tune kernel safely (`ip_local_port_range`, `tcp_tw_reuse=1` for client sockets, never deprecated `tcp_tw_recycle`).',
    ],
    referenceAnswer:
      'Each outbound socket to a single `(dest_ip, dest_port)` uses one ephemeral port from `ip_local_port_range` (typically 32768–60999). Short-lived connections leave sockets in `TIME_WAIT` for 2*MSL (60s), exhausting the ~28k ports at ~500 req/s. The primary fix is HTTP keep-alive / HTTP/2 pooling in Envoy so connections are reused. Secondary mitigations: widen `ip_local_port_range` (`1024 65535`), enable `net.ipv4.tcp_tw_reuse = 1`, or spread across multiple backend IPs.',
    crackPlanPhaseId: 'phase-1',
  },
  {
    id: 'q-swiggy-autoscaling',
    company: 'Swiggy',
    role: 'DevOps Lead / Staff SRE',
    askedDate: '2026-01',
    topic: 'Kubernetes',
    difficulty: 'Intermediate',
    title: 'Scaling order-dispatch workers on SQS queue depth instead of CPU',
    prompt:
      'Dinner-peak order bursts saturate your RabbitMQ/SQS queues before CPU HPA reacts, causing 45-second dispatch delays. How do you configure event-driven autoscaling and prevent scale-down thrashing?',
    evaluationPoints: [
      'Use KEDA `ScaledObject` targeting queue depth / message age rather than lagging CPU metrics.',
      'Configure HPA `behavior.scaleUp` (fast burst) and `behavior.scaleDown.stabilizationWindowSeconds`.',
      'Ensure node provisioner (Karpenter) pre-warms or provisions fast spot/on-demand capacity.',
      'Handle graceful SIGTERM drain so in-flight SQS messages are completed or visibility-timeout safe.',
    ],
    referenceAnswer:
      'Deploy KEDA with an SQS/RabbitMQ scaler triggering on `queueLength: 20` per pod and `cooldownPeriod: 300` to avoid thrashing between meal waves. Pair with Karpenter `NodePool` consolidation `WhenEmptyOrUnderutilized` + Pod Topology Spread across AZs, and implement SIGTERM handlers that stop polling new messages while finishing current visibility-window work.',
    crackPlanPhaseId: 'phase-2',
  },
  {
    id: 'q-datadog-prometheus-card',
    company: 'Datadog',
    role: 'Observability Solutions Engineer',
    askedDate: '2026-02',
    topic: 'Observability & Incident',
    difficulty: 'Intermediate',
    title: 'Fixing Prometheus / metrics high-cardinality explosion',
    prompt:
      'A developer adds `user_id` and `request_path` (with raw UUIDs) as Prometheus metric labels. Memory on your Prometheus server triples and dashboards time out. How do you contain and permanently prevent this?',
    evaluationPoints: [
      'Explain why every unique label combination creates a separate TSDB time series in RAM.',
      'Apply immediate relief via Prometheus `metric_relabel_configs` (`labeldrop` or dropping noisy series).',
      'Normalize route templates (`/orders/:id`) in middleware and move high-cardinality IDs to logs/traces/exemplars.',
      'Enforce `sample_limit` per scrape target and CI linter checks on metric label schemas.',
    ],
    referenceAnswer:
      'Time-series cardinality scales multiplicatively with unique label values, inflating TSDB head chunks and index lookups. Immediately add `metric_relabel_configs` to drop `user_id` or raw `request_path` and set `sample_limit` on ServiceMonitors. Long-term, normalize HTTP route templates (`/users/{id}`), keep user/request IDs in structured logs and OpenTelemetry traces linked via Prometheus exemplars.',
    crackPlanPhaseId: 'phase-3',
  },
  {
    id: 'q-zomato-aws-failover',
    company: 'Zomato',
    role: 'Cloud Architect / SRE',
    askedDate: '2025-12',
    topic: 'AWS & Cloud',
    difficulty: 'Production-Hard',
    title: 'Multi-AZ vs. Multi-Region failover tradeoffs for high-write checkout',
    prompt:
      'Leadership asks for sub-60-second RTO and zero RPO across AWS regions for the checkout database. Explain what is physically realistic, what breaks, and the architecture you recommend.',
    evaluationPoints: [
      'Call out CAP / speed-of-light latency tradeoff: synchronous cross-region writes hurt every checkout.',
      'Differentiate Multi-AZ synchronous replication (RPO=0, <60s failover) vs. Multi-Region async Aurora Global.',
      'Address split-brain risk, DNS TTL caching, and read-replica promotion runbooks.',
      'Propose pragmatic hybrid: Multi-AZ active + warm standby region with Route53 ARC health checks.',
    ],
    referenceAnswer:
      'True RPO=0 across distant AWS regions requires synchronous quorum writes, adding 40–120ms per transaction and coupling availability to WAN health. Instead, guarantee RPO=0 via Multi-AZ synchronous RDS/Aurora within the primary region, and use Aurora Global Database (async <1s RPO) to a secondary region with pre-provisioned EKS nodes and Route53 Application Recovery Controller for controlled failover.',
    crackPlanPhaseId: 'phase-4',
  },
  {
    id: 'q-freshworks-linux-disk',
    company: 'Freshworks',
    role: 'DevOps Engineer',
    askedDate: '2026-01',
    topic: 'Linux & Networking',
    difficulty: 'Foundational',
    title: 'Disk shows 100% full in `df -h`, but `du -sh` only accounts for 40%',
    prompt:
      'An application VM alerts on disk full (`No space left on device`), yet `du -sh /*` reports less than half the volume used. What are the two classic Linux causes and how do you fix them without rebooting?',
    evaluationPoints: [
      'Cause 1: Deleted files still held open by a running process (`lsof +L1` / `/proc/<pid>/fd`).',
      'Cause 2: Inode exhaustion (`df -i` at 100% due to millions of tiny files/sessions).',
      'Safely truncate open deleted fd (`: > /proc/<pid>/fd/<fd>`) or reload service with logrotate `copytruncate`/USR1.',
      'Identify hidden mount-point files masked by mounted volumes.',
    ],
    referenceAnswer:
      'First check `df -i` for inode exhaustion (common with uncleaned temp/cache files). If inodes are fine, run `lsof +L1` to find unlinked-but-open files—typically rotated logs still held by a daemon. Reclaim space safely by sending the daemon its reopen signal (e.g., `kill -USR1` for Nginx) or truncating `/proc/<pid>/fd/<fd>`, never `rm -rf` blindly on active logs.',
    crackPlanPhaseId: 'phase-1',
  },
  {
    id: 'q-postman-eks-iam',
    company: 'Postman',
    role: 'Platform Security / DevOps Engineer',
    askedDate: '2026-02',
    topic: 'AWS & Cloud',
    difficulty: 'Intermediate',
    title: 'Eliminating static AWS keys in Kubernetes via IRSA / EKS Pod Identity',
    prompt:
      'Legacy workloads use shared IAM access keys stored in Kubernetes Secrets to access S3 and SQS. How do you migrate to short-lived Pod identities and verify least-privilege boundaries?',
    evaluationPoints: [
      'Compare IMDSv2 node-role blast radius vs. IRSA (OIDC) / EKS Pod Identity per ServiceAccount.',
      'Restrict trust policy with `StringEquals` on `sub` (`system:serviceaccount:ns:sa`) and `aud`.',
      'Block Pod access to node IMDS (`hop-limit=1` on EC2 instances) so workloads cannot steal node roles.',
      'Audit unused permissions via IAM Access Analyzer and rotate/revoke legacy static keys.',
    ],
    referenceAnswer:
      'Adopt EKS Pod Identity (or IRSA with OIDC) mapping each Kubernetes `ServiceAccount` to a scoped IAM role with short-lived STS tokens. Enforce IMDSv2 with `HttpPutResponseHopLimit=1` on worker nodes so pods cannot reach the node instance profile. Validate permissions in staging using IAM Access Analyzer before deleting legacy static secrets.',
    crackPlanPhaseId: 'phase-1',
  },
  {
    id: 'q-phonepe-k8s-network',
    company: 'PhonePe',
    role: 'Kubernetes Infrastructure Engineer',
    askedDate: '2026-02',
    topic: 'Linux & Networking',
    difficulty: 'Intermediate',
    title: 'Zero-trust Kubernetes NetworkPolicies and CoreDNS pitfalls',
    prompt:
      'After applying a default-deny egress `NetworkPolicy` in a payment namespace, every service fails with DNS resolution timeouts even though target IPs are allowlisted. What went wrong and how do you model it properly?',
    evaluationPoints: [
      'Default-deny egress blocks UDP/TCP port 53 to `kube-system` CoreDNS pods.',
      'Allow egress to `namespaceSelector: kubernetes.io/metadata.name: kube-system` + `k8s-app: kube-dns` on UDP/TCP 53.',
      'Understand CNI enforcement (Calico/Cilium) vs. default kubenet (which ignores NetworkPolicies).',
      'Watch `ndots:5` DNS amplification inside Kubernetes and tune `ndots:2` where needed.',
    ],
    referenceAnswer:
      'A default-deny egress policy blocks DNS packets to CoreDNS in `kube-system`. Always pair default-deny egress with an explicit rule allowing UDP/TCP port 53 to pods labeled `k8s-app: kube-dns` in `kube-system` (and verify your CNI supports NetworkPolicy—e.g., Cilium or Calico). Also tune `dnsConfig: ndots: 2` on high-RPS services to cut redundant search-domain lookups.',
    crackPlanPhaseId: 'phase-1',
  },
  {
    id: 'q-cred-mlops-gpu',
    company: 'CRED',
    role: 'MLOps & GenAI Platform Engineer',
    askedDate: '2026-02',
    topic: 'MLOps & GenAI',
    difficulty: 'Production-Hard',
    title: 'Serving quantized LLMs on EKS GPU nodes with predictable cold-start SLA',
    prompt:
      'Your internal RAG assistant uses vLLM on A10G GPU nodes, but scaling from 1 to 3 replicas takes 7 minutes due to 18 GB model downloads and container pulls. How do you bring scale-up under 60 seconds?',
    evaluationPoints: [
      'Separate model weights from container image; pre-stage weights on NVMe/EFS/FSx Lustre or Soci/eStargz lazy image pulls.',
      'Pre-pull container images via DaemonSet or AMI baking on GPU nodepools.',
      'Configure Karpenter GPU NodePool with spot+on-demand fallback and capacity-aware `startupProbe`.',
      'Autoscale on vLLM queue metrics (`vllm:num_requests_waiting`) & KV-cache utilization rather than GPU % alone.',
    ],
    referenceAnswer:
      'Never bake 18 GB weights into the Docker image. Bake the base CUDA/vLLM runtime into the GPU AMI (or use EBS snapshot / FSx for Lustre) and mount weights read-only from local NVMe cache synced at node boot. Configure a `startupProbe` with generous `failureThreshold` while weights load into VRAM, and drive KEDA autoscaling from `vllm:num_requests_waiting` and KV-cache saturation.',
    crackPlanPhaseId: 'phase-4',
  },
  {
    id: 'q-zerodha-cicd-supply',
    company: 'Zerodha',
    role: 'DevOps & Security Engineer',
    askedDate: '2026-01',
    topic: 'CI/CD & GitOps',
    difficulty: 'Foundational',
    title: 'Hardening container builds: multi-stage Dockerfiles, SBOMs, and non-root runtime',
    prompt:
      'A security audit flags your production Node/Python images for running as UID 0, shipping compilers/curl inside runtime layers, and lacking provenance. Show the concrete Dockerfile and CI controls you apply.',
    evaluationPoints: [
      'Use multi-stage builds copying only runtime artifacts into `distroless` or minimal `alpine`/slim.',
      'Set explicit non-root `USER 10001:10001` and `readOnlyRootFilesystem: true` in Pod securityContext.',
      'Pin base image digests (`@sha256:...`), generate SPDX/CycloneDX SBOM, and scan with Trivy/Grype.',
      'Sign artifacts via Cosign keyless OIDC and enforce admission with Kyverno/OPA.',
    ],
    referenceAnswer:
      'Switch to multi-stage builds where stage 1 compiles dependencies and stage 2 copies only artifacts into `gcr.io/distroless/nodejs22-debian12:nonroot` pinned by SHA256 digest. Drop all Linux capabilities (`capabilities.drop: ["ALL"]`), enable `readOnlyRootFilesystem: true`, generate an SBOM + Trivy CRITICAL/HIGH gate in CI, and verify Cosign signatures in Kubernetes via Kyverno.',
    crackPlanPhaseId: 'phase-3',
  },
  {
    id: 'q-hashicorp-mlops-rag',
    company: 'Freshworks',
    role: 'AI Infrastructure Engineer',
    askedDate: '2026-02',
    topic: 'MLOps & GenAI',
    difficulty: 'Intermediate',
    title: 'Evaluating and guarding production LLM/RAG gateways against latency & token cost spikes',
    prompt:
      'Your enterprise support copilot hits unexpected OpenAI/Bedrock rate limits and runaway token bills during peak ticket volume. Design the AI Gateway layer, caching strategy, and observability.',
    evaluationPoints: [
      'Introduce an AI Gateway (LiteLLM/Envoy AI Gateway) with per-tenant token budgets & rate limits.',
      'Add semantic/exact prompt caching (Redis) and fallback routing across primary/secondary model providers.',
      'Emit structured telemetry: TTFT (time to first token), tokens/sec, prompt/completion cost, and retrieval recall.',
      'Protect against prompt injection & PII leakage via input/output guardrails before model invocation.',
    ],
    referenceAnswer:
      'Route all model traffic through an AI Gateway enforcing per-tenant TPM/RPM quotas, circuit breakers, and cross-region/multi-provider fallback (e.g., Bedrock -> Azure OpenAI). Cache deterministic classification/FAQ embeddings in Redis, redact PII before upstream calls, and track TTFT, p95 generation latency, token cost per ticket, and retrieval hit-rate in Prometheus/OpenTelemetry.',
    crackPlanPhaseId: 'phase-4',
  },
];

export const CRACK_PLAN_PHASES = [
  {
    id: 'phase-1',
    phaseNumber: '01',
    title: 'Linux, Networking & Cloud Foundations',
    timeframe: 'Weeks 1–2',
    summary:
      'Master Linux internals, TCP/DNS troubleshooting, IAM least-privilege boundaries, and AWS/GCP production networking.',
    milestones: [
      {
        id: 'm1-linux-proc',
        title: 'Linux Process, File Descriptor & Disk Forensics Drill',
        deliverable: 'Debug open deleted FDs, inode exhaustion, and systemd cgroup limits cleanly.',
        estimatedHours: 4,
        linkedTopic: 'Linux & Networking',
        linkedQuestionIds: ['q-freshworks-linux-disk'],
      },
      {
        id: 'm1-tcp-ephemeral',
        title: 'TCP Lifecycle, Ephemeral Ports & DNS Trace Lab',
        deliverable: 'Packet-capture + `ss`/`conntrack` playbook for TIME_WAIT & ndots latency.',
        estimatedHours: 5,
        linkedTopic: 'Linux & Networking',
        linkedQuestionIds: ['q-uber-linux-ephemeral', 'q-phonepe-k8s-network'],
      },
      {
        id: 'm1-vpc-iam',
        title: 'Zero-Trust IAM, OIDC & IMDSv2 Hardening',
        deliverable: 'Migrate static keys to short-lived IRSA / EKS Pod Identity.',
        estimatedHours: 4,
        linkedTopic: 'AWS & Cloud',
        linkedQuestionIds: ['q-postman-eks-iam'],
      },
      {
        id: 'm1-cloud-ha',
        title: 'Multi-AZ Load Balancing & Security Group Matrix',
        deliverable: 'Design private-subnet EKS + ALB/NLB ingress topology diagram.',
        estimatedHours: 4,
        linkedTopic: 'AWS & Cloud',
        linkedQuestionIds: ['q-postman-eks-iam', 'q-phonepe-k8s-network'],
      },
    ],
  },
  {
    id: 'phase-2',
    phaseNumber: '02',
    title: 'Containers, Kubernetes & Troubleshooting',
    timeframe: 'Weeks 3–4',
    summary:
      'Go beyond basic YAML: diagnose CrashLoopBackOff, cgroup OOMKills, graceful pod termination, and event-driven autoscaling.',
    milestones: [
      {
        id: 'm2-k8s-lifecycle',
        title: 'Zero-Downtime Pod Termination & Readiness Gates',
        deliverable: 'Eliminate rolling-update 502s with preStop + ALB readiness gates.',
        estimatedHours: 5,
        linkedTopic: 'Kubernetes',
        linkedQuestionIds: ['q-aws-eks-502'],
      },
      {
        id: 'm2-oom-cgroups',
        title: 'Memory Limits, cgroup v2 & OOMKilled Debugging',
        deliverable: 'Tune requests/limits, GOMEMLIMIT, and emptyDir memory caps.',
        estimatedHours: 5,
        linkedTopic: 'Kubernetes',
        linkedQuestionIds: ['q-gcp-gke-oom'],
      },
      {
        id: 'm2-keda-hpa',
        title: 'Queue-Driven Autoscaling with KEDA & Karpenter',
        deliverable: 'Configure scale-up burst & stabilization windows without thrashing.',
        estimatedHours: 4,
        linkedTopic: 'Kubernetes',
        linkedQuestionIds: ['q-swiggy-autoscaling'],
      },
      {
        id: 'm2-k8s-lab-sim',
        title: 'Complete All 3 Interactive K8s Sandbox Scenarios',
        deliverable: 'Resolve CrashLoopBackOff, Replica Scaling, and OOMKilled missions.',
        estimatedHours: 3,
        linkedTopic: 'Kubernetes',
        linkedQuestionIds: ['q-aws-eks-502', 'q-gcp-gke-oom'],
      },
    ],
  },
  {
    id: 'phase-3',
    phaseNumber: '03',
    title: 'IaC, CI/CD GitOps & Observability',
    timeframe: 'Week 5',
    summary:
      'Build blast-radius-isolated Terraform pipelines, signed multi-cluster GitOps workflows, and low-cardinality SLO telemetry.',
    milestones: [
      {
        id: 'm3-tf-state',
        title: 'Layered Terraform State & CI OIDC Plan-on-PR',
        deliverable: 'Split state by blast radius with S3 locking & automated drift checks.',
        estimatedHours: 5,
        linkedTopic: 'Terraform & IaC',
        linkedQuestionIds: ['q-razorpay-tf-state'],
      },
      {
        id: 'm3-supply-chain',
        title: 'Hardened Distroless Containers, SBOM & Cosign',
        deliverable: 'Non-root multi-stage Dockerfile + Trivy gate + Kyverno verify.',
        estimatedHours: 4,
        linkedTopic: 'CI/CD & GitOps',
        linkedQuestionIds: ['q-zerodha-cicd-supply'],
      },
      {
        id: 'm3-argocd-rollouts',
        title: 'Progressive ArgoCD + Canary Rollout Automation',
        deliverable: 'Prometheus AnalysisTemplate auto-rollback on 5xx/latency breach.',
        estimatedHours: 5,
        linkedTopic: 'CI/CD & GitOps',
        linkedQuestionIds: ['q-flipkart-argocd'],
      },
      {
        id: 'm3-prom-cardinality',
        title: 'Prometheus Cardinality Guardrails & OTel Exemplars',
        deliverable: 'Relabeling rules, sample limits, and metric-to-trace correlation.',
        estimatedHours: 4,
        linkedTopic: 'Observability & Incident',
        linkedQuestionIds: ['q-datadog-prometheus-card'],
      },
    ],
  },
  {
    id: 'phase-4',
    phaseNumber: '04',
    title: 'System Design, Incident Drills & Mock Loops',
    timeframe: 'Week 6',
    summary:
      'Synthesize architecture tradeoffs, live SEV-1 incident triage, and AI/MLOps inference platform scaling under interview pressure.',
    milestones: [
      {
        id: 'm4-sev1-triage',
        title: 'Live SEV-1 Triage: Low CPU + High p99 Latency',
        deliverable: '15-minute structured trace/pool-saturation mitigation drill.',
        estimatedHours: 4,
        linkedTopic: 'Observability & Incident',
        linkedQuestionIds: ['q-atlassian-incident'],
      },
      {
        id: 'm4-dr-rto-rpo',
        title: 'Multi-AZ vs. Multi-Region Disaster Recovery Design',
        deliverable: 'Whiteboard Aurora Global failover, RTO/RPO, and split-brain checks.',
        estimatedHours: 4,
        linkedTopic: 'AWS & Cloud',
        linkedQuestionIds: ['q-zomato-aws-failover'],
      },
      {
        id: 'm4-mlops-gateway',
        title: 'GPU LLM Serving & AI Gateway Cost/Latency Guardrails',
        deliverable: 'Fast weight-staging architecture + token budget & caching design.',
        estimatedHours: 5,
        linkedTopic: 'MLOps & GenAI',
        linkedQuestionIds: ['q-cred-mlops-gpu', 'q-hashicorp-mlops-rag'],
      },
      {
        id: 'm4-mock-loop',
        title: 'Timed 45-Minute Production Architecture Mock Loop',
        deliverable: 'Complete 12+ company interview questions and review reference rubrics.',
        estimatedHours: 4,
        linkedTopic: 'Observability & Incident',
        linkedQuestionIds: ['q-atlassian-incident', 'q-zomato-aws-failover'],
      },
    ],
  },
];

export const K8S_LAB_SCENARIOS = [
  {
    id: 'lab-crashloop',
    code: 'LAB-01',
    title: 'Fix CrashLoopBackOff in checkout-api',
    namespace: 'production',
    targetPod: 'checkout-api',
    symptom: 'Pod restarts repeatedly due to missing DB_POOL_URL environment key.',
    suggestedCommands: [
      'kubectl get pods',
      'kubectl describe pod checkout-api',
      'kubectl logs checkout-api',
      'kubectl apply -f fix-checkout-env.yaml',
    ],
    fixCommand: 'kubectl apply -f fix-checkout-env.yaml',
  },
  {
    id: 'lab-scale',
    code: 'LAB-02',
    title: 'Scale payment-worker & Verify Readiness',
    namespace: 'production',
    targetPod: 'payment-worker',
    symptom: 'Single replica cannot drain peak UPI webhook backlog.',
    suggestedCommands: [
      'kubectl get pods',
      'kubectl scale deployment/payment-worker --replicas=3',
    ],
    fixCommand: 'kubectl scale deployment/payment-worker --replicas=3',
  },
  {
    id: 'lab-oom',
    code: 'LAB-03',
    title: 'Diagnose OOMKilled & Patch Memory Limits',
    namespace: 'production',
    targetPod: 'ml-inference-worker',
    symptom: 'Container killed by cgroup OOM killer (Exit Code 137) at 256Mi limit.',
    suggestedCommands: [
      'kubectl top pods',
      'kubectl apply -f fix-memory-limits.yaml',
    ],
    fixCommand: 'kubectl apply -f fix-memory-limits.yaml',
  },
];

const BASE_NODES = [
  {
    name: 'control-plane-01',
    status: 'Ready',
    roles: 'control-plane',
    age: '14d',
    version: 'v1.31.2',
    cpu: '18%',
    memory: '41%',
  },
  {
    name: 'worker-spot-01',
    status: 'Ready',
    roles: 'worker',
    age: '14d',
    version: 'v1.31.2',
    cpu: '46%',
    memory: '62%',
  },
  {
    name: 'worker-spot-02',
    status: 'Ready',
    roles: 'worker',
    age: '14d',
    version: 'v1.31.2',
    cpu: '39%',
    memory: '58%',
  },
];

const BASE_PODS = [
  {
    name: 'checkout-api-7d9f4b8c9-k2m4p',
    namespace: 'production',
    ready: '0/1',
    status: 'CrashLoopBackOff',
    restarts: 7,
    age: '12m',
    node: 'worker-spot-01',
    cpu: '12m',
    memory: '64Mi',
  },
  {
    name: 'payment-worker-6c8b7f5d4-x9n2q',
    namespace: 'production',
    ready: '1/1',
    status: 'Running',
    restarts: 0,
    age: '4h',
    node: 'worker-spot-02',
    cpu: '185m',
    memory: '210Mi',
  },
  {
    name: 'ml-inference-worker-5f9c4d2b8-r4t7v',
    namespace: 'production',
    ready: '0/1',
    status: 'OOMKilled',
    restarts: 4,
    age: '28m',
    node: 'worker-spot-01',
    cpu: '240m',
    memory: '256Mi',
  },
  {
    name: 'ingress-envoy-gateway-8b7c6d5f4-p3w9z',
    namespace: 'production',
    ready: '1/1',
    status: 'Running',
    restarts: 0,
    age: '6d',
    node: 'worker-spot-02',
    cpu: '68m',
    memory: '128Mi',
  },
  {
    name: 'coredns-7b9d8f6c5-m1v8k',
    namespace: 'kube-system',
    ready: '1/1',
    status: 'Running',
    restarts: 0,
    age: '14d',
    node: 'control-plane-01',
    cpu: '14m',
    memory: '42Mi',
  },
  {
    name: 'prometheus-server-0',
    namespace: 'monitoring',
    ready: '1/1',
    status: 'Running',
    restarts: 0,
    age: '14d',
    node: 'worker-spot-02',
    cpu: '142m',
    memory: '412Mi',
  },
];

export const INITIAL_K8S_CLUSTER_STATE = {
  clusterName: 'dwai-sandbox-01',
  clusterVersion: 'v1.31.2',
  nodes: BASE_NODES,
  pods: BASE_PODS,
  completedLabIds: [],
};

function deriveClusterFromCompletedLabs(completedLabIds = []) {
  const completedSet = new Set(Array.isArray(completedLabIds) ? completedLabIds : []);
  let pods = BASE_PODS.map((pod) => ({ ...pod }));

  if (completedSet.has('lab-crashloop')) {
    pods = pods.map((pod) =>
      pod.name.startsWith('checkout-api')
        ? {
            ...pod,
            ready: '1/1',
            status: 'Running',
            cpu: '48m',
            memory: '118Mi',
          }
        : pod,
    );
  }

  if (completedSet.has('lab-scale')) {
    const hasReplica2 = pods.some((p) => p.name === 'payment-worker-6c8b7f5d4-m7k4w');
    if (!hasReplica2) {
      pods.push(
        {
          name: 'payment-worker-6c8b7f5d4-m7k4w',
          namespace: 'production',
          ready: '1/1',
          status: 'Running',
          restarts: 0,
          age: '1m',
          node: 'worker-spot-01',
          cpu: '92m',
          memory: '164Mi',
        },
        {
          name: 'payment-worker-6c8b7f5d4-q2z8n',
          namespace: 'production',
          ready: '1/1',
          status: 'Running',
          restarts: 0,
          age: '1m',
          node: 'worker-spot-02',
          cpu: '88m',
          memory: '158Mi',
        },
      );
    }
  }

  if (completedSet.has('lab-oom')) {
    pods = pods.map((pod) =>
      pod.name.startsWith('ml-inference-worker')
        ? {
            ...pod,
            ready: '1/1',
            status: 'Running',
            cpu: '210m',
            memory: '384Mi',
          }
        : pod,
    );
  }

  return {
    clusterName: INITIAL_K8S_CLUSTER_STATE.clusterName,
    clusterVersion: INITIAL_K8S_CLUSTER_STATE.clusterVersion,
    nodes: BASE_NODES.map((n) => ({ ...n })),
    pods,
    completedLabIds: Array.from(completedSet),
  };
}

function pad(value, width) {
  const str = String(value);
  return str.length >= width ? `${str}  ` : str + ' '.repeat(width - str.length);
}

function formatNodesTable(nodes) {
  const header = `${pad('NAME', 20)}${pad('STATUS', 10)}${pad('ROLES', 16)}${pad('AGE', 8)}${pad('VERSION', 10)}`;
  const rows = nodes.map(
    (n) => `${pad(n.name, 20)}${pad(n.status, 10)}${pad(n.roles, 16)}${pad(n.age, 8)}${pad(n.version, 10)}`,
  );
  return [header, ...rows].join('\n');
}

function formatPodsTable(pods, includeNamespace) {
  const header = includeNamespace
    ? `${pad('NAMESPACE', 14)}${pad('NAME', 40)}${pad('READY', 8)}${pad('STATUS', 19)}${pad('RESTARTS', 10)}${pad('AGE', 6)}`
    : `${pad('NAME', 40)}${pad('READY', 8)}${pad('STATUS', 19)}${pad('RESTARTS', 10)}${pad('AGE', 6)}`;

  const rows = pods.map((p) =>
    includeNamespace
      ? `${pad(p.namespace, 14)}${pad(p.name, 40)}${pad(p.ready, 8)}${pad(p.status, 19)}${pad(p.restarts, 10)}${pad(p.age, 6)}`
      : `${pad(p.name, 40)}${pad(p.ready, 8)}${pad(p.status, 19)}${pad(p.restarts, 10)}${pad(p.age, 6)}`,
  );
  return [header, ...rows].join('\n');
}

export function runSimulatedKubectl(cmd, k8sLabState) {
  const baseCompleted = Array.isArray(k8sLabState?.completedLabIds)
    ? k8sLabState.completedLabIds
    : [];
  const currentState = deriveClusterFromCompletedLabs(baseCompleted);
  const completedSet = new Set(currentState.completedLabIds);
  const normalizedCmd = String(cmd || '')
    .trim()
    .replace(/\s+/g, ' ');
  const lowerCmd = normalizedCmd.toLowerCase();

  if (!normalizedCmd) {
    return {
      output: 'Type `help` to inspect available sandbox kubectl commands.',
      nextState: currentState,
      completedLabIds: currentState.completedLabIds,
      newlyCompletedLabId: null,
      cleared: false,
    };
  }

  if (lowerCmd === 'clear') {
    return {
      output: '',
      nextState: currentState,
      completedLabIds: currentState.completedLabIds,
      newlyCompletedLabId: null,
      cleared: true,
    };
  }

  if (lowerCmd === 'help') {
    const output = [
      'DevOpsWithAI Simulated Kubernetes Sandbox (v1.31.2)',
      'Available diagnostic & remediation commands:',
      '  kubectl get nodes',
      '  kubectl get pods',
      '  kubectl get pods -A',
      '  kubectl describe pod checkout-api',
      '  kubectl logs checkout-api',
      '  kubectl top pods',
      '  kubectl apply -f fix-checkout-env.yaml',
      '  kubectl scale deployment/payment-worker --replicas=3',
      '  kubectl apply -f fix-memory-limits.yaml',
      '  clear',
    ].join('\n');

    return {
      output,
      nextState: currentState,
      completedLabIds: currentState.completedLabIds,
      newlyCompletedLabId: null,
      cleared: false,
    };
  }

  if (lowerCmd === 'kubectl get nodes') {
    return {
      output: formatNodesTable(currentState.nodes),
      nextState: currentState,
      completedLabIds: currentState.completedLabIds,
      newlyCompletedLabId: null,
      cleared: false,
    };
  }

  if (lowerCmd === 'kubectl get pods' || lowerCmd === 'kubectl get pods -n production') {
    const prodPods = currentState.pods.filter((p) => p.namespace === 'production');
    return {
      output: formatPodsTable(prodPods, false),
      nextState: currentState,
      completedLabIds: currentState.completedLabIds,
      newlyCompletedLabId: null,
      cleared: false,
    };
  }

  if (lowerCmd === 'kubectl get pods -a' || lowerCmd === 'kubectl get pods --all-namespaces') {
    return {
      output: formatPodsTable(currentState.pods, true),
      nextState: currentState,
      completedLabIds: currentState.completedLabIds,
      newlyCompletedLabId: null,
      cleared: false,
    };
  }

  if (
    lowerCmd === 'kubectl describe pod checkout-api' ||
    lowerCmd === 'kubectl describe pod checkout-api -n production'
  ) {
    const isFixed = completedSet.has('lab-crashloop');
    const output = isFixed
      ? [
          'Name:         checkout-api-7d9f4b8c9-k2m4p',
          'Namespace:    production',
          'Node:         worker-spot-01/10.24.12.18',
          'Status:       Running',
          'Containers:',
          '  checkout-api:',
          '    Image:      registry.devopswithai.in/checkout-api:v2.14.3',
          '    State:      Running',
          '    Ready:      True',
          '    Env:',
          '      DB_POOL_URL: <set to key "DB_POOL_URL" in secret "checkout-db-secret">',
          'Events:',
          '  Normal  Pulled   2m   kubelet  Successfully pulled image',
          '  Normal  Started  2m   kubelet  Started container checkout-api (readiness probe passed)',
        ].join('\n')
      : [
          'Name:         checkout-api-7d9f4b8c9-k2m4p',
          'Namespace:    production',
          'Node:         worker-spot-01/10.24.12.18',
          'Status:       Running (Container Waiting: CrashLoopBackOff)',
          'Containers:',
          '  checkout-api:',
          '    Image:      registry.devopswithai.in/checkout-api:v2.14.3',
          '    State:      Waiting',
          '      Reason:   CrashLoopBackOff',
          '    Last State: Terminated (Exit Code: 1)',
          'Events:',
          '  Warning  BackOff  35s (x7 over 12m)  kubelet  Back-off restarting failed container checkout-api',
          'Hint: Run `kubectl logs checkout-api` or apply `fix-checkout-env.yaml`.',
        ].join('\n');

    return {
      output,
      nextState: currentState,
      completedLabIds: currentState.completedLabIds,
      newlyCompletedLabId: null,
      cleared: false,
    };
  }

  if (
    lowerCmd === 'kubectl logs checkout-api' ||
    lowerCmd === 'kubectl logs checkout-api -n production'
  ) {
    const isFixed = completedSet.has('lab-crashloop');
    const output = isFixed
      ? [
          '2026-12-10T04:55:10Z INFO  booting checkout-api v2.14.3',
          '2026-12-10T04:55:11Z INFO  DB_POOL_URL validated (TLS=require, pool=24)',
          '2026-12-10T04:55:11Z INFO  HTTP server listening on :8080 (/healthz ready)',
        ].join('\n')
      : [
          '2026-12-10T04:50:02Z INFO  booting checkout-api v2.14.3',
          '2026-12-10T04:50:02Z FATAL missing required env var: DB_POOL_URL',
          '2026-12-10T04:50:02Z ERROR exiting with code 1 (secret key DB_POOL_URL not mounted)',
          'Hint: Run `kubectl apply -f fix-checkout-env.yaml` to patch the deployment.',
        ].join('\n');

    return {
      output,
      nextState: currentState,
      completedLabIds: currentState.completedLabIds,
      newlyCompletedLabId: null,
      cleared: false,
    };
  }

  if (lowerCmd === 'kubectl top pods' || lowerCmd === 'kubectl top pods -n production') {
    const prodPods = currentState.pods.filter((p) => p.namespace === 'production');
    const header = `${pad('NAME', 40)}${pad('CPU(cores)', 14)}${pad('MEMORY(bytes)', 14)}`;
    const rows = prodPods.map(
      (p) => `${pad(p.name, 40)}${pad(p.cpu, 14)}${pad(p.memory, 14)}`,
    );
    const note = completedSet.has('lab-oom')
      ? '\nAll production workloads are within memory limits.'
      : '\nAlert: ml-inference-worker hitting 256Mi/256Mi limit (OOMKilled). Run `kubectl apply -f fix-memory-limits.yaml`.';

    return {
      output: [header, ...rows].join('\n') + note,
      nextState: currentState,
      completedLabIds: currentState.completedLabIds,
      newlyCompletedLabId: null,
      cleared: false,
    };
  }

  if (lowerCmd === 'kubectl apply -f fix-checkout-env.yaml') {
    const alreadyDone = completedSet.has('lab-crashloop');
    completedSet.add('lab-crashloop');
    const nextState = deriveClusterFromCompletedLabs(Array.from(completedSet));

    return {
      output: [
        'secret/checkout-db-secret configured',
        'deployment.apps/checkout-api configured',
        'Waiting for deployment "checkout-api" rollout to finish: 1 of 1 updated replicas are available...',
        'Lab LAB-01 completed: checkout-api is now Running (1/1 Ready).',
      ].join('\n'),
      nextState,
      completedLabIds: nextState.completedLabIds,
      newlyCompletedLabId: alreadyDone ? null : 'lab-crashloop',
      cleared: false,
    };
  }

  if (lowerCmd === 'kubectl scale deployment/payment-worker --replicas=3') {
    const alreadyDone = completedSet.has('lab-scale');
    completedSet.add('lab-scale');
    const nextState = deriveClusterFromCompletedLabs(Array.from(completedSet));

    return {
      output: [
        'deployment.apps/payment-worker scaled',
        '3/3 replicas scheduled across worker-spot-01 and worker-spot-02 (Ready: True).',
        'Lab LAB-02 completed: payment-worker scaled to 3 replicas.',
      ].join('\n'),
      nextState,
      completedLabIds: nextState.completedLabIds,
      newlyCompletedLabId: alreadyDone ? null : 'lab-scale',
      cleared: false,
    };
  }

  if (lowerCmd === 'kubectl apply -f fix-memory-limits.yaml') {
    const alreadyDone = completedSet.has('lab-oom');
    completedSet.add('lab-oom');
    const nextState = deriveClusterFromCompletedLabs(Array.from(completedSet));

    return {
      output: [
        'deployment.apps/ml-inference-worker patched (limits.memory: 256Mi -> 512Mi, GOMEMLIMIT=420MiB)',
        'pod/ml-inference-worker-5f9c4d2b8-r4t7v restarted cleanly (Exit Code 0).',
        'Lab LAB-03 completed: OOMKilled resolved and memory headroom verified.',
      ].join('\n'),
      nextState,
      completedLabIds: nextState.completedLabIds,
      newlyCompletedLabId: alreadyDone ? null : 'lab-oom',
      cleared: false,
    };
  }

  return {
    output: [
      `Unsupported sandbox command: "${normalizedCmd}"`,
      'Run `help` to list supported kubectl inspection and remediation commands.',
      'Quick wins: `kubectl get pods`, `kubectl describe pod checkout-api`, `kubectl top pods`.',
    ].join('\n'),
    nextState: currentState,
    completedLabIds: currentState.completedLabIds,
    newlyCompletedLabId: null,
    cleared: false,
  };
}
