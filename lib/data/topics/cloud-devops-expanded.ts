import type { Lesson } from '../../types';

/**
 * Additional Cloud & DevOps lessons, spread into cloudDevopsTopic.
 * Existing lessons cover Docker, Linux, and CI/CD.
 */
export const cloudDevopsExtraLessons: Lesson[] = [
  // ── 1. KUBERNETES ──────────────────────────────────────────────────────────
  {
    id: 'devops-kubernetes',
    title: 'Kubernetes — Orchestration Fundamentals',
    duration: '55 min',
    sections: [
      {
        type: 'text',
        content: 'Docker runs a container on one machine. Kubernetes runs thousands across a fleet, restarts them when they die, moves them when a node fails, and rolls out new versions without downtime. The mental shift that makes it click: you never tell Kubernetes what to DO. You declare what you WANT, and a control loop continuously works to make reality match.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The reconciliation loop, and the objects it manages',
        content: `THE ONE IDEA BEHIND EVERYTHING:

  desired state (your YAML)  ─┐
                              ├─→ controller compares ─→ takes action
  actual state (the cluster) ─┘        forever, every few seconds

  You say "I want 3 replicas". A pod dies. The controller notices
  2 != 3 and starts one. You never wrote "start a pod".
  This is why kubectl delete pod on a Deployment-managed pod just
  brings a new one back — you deleted actual state, not desired state.

THE OBJECTS, smallest to largest:

  POD         one or more containers sharing a network namespace and
              storage. The smallest deployable unit. Pods are CATTLE:
              ephemeral, disposable, never repaired — only replaced.
              A pod's IP changes every restart, which is why you never
              address pods directly.

  REPLICASET  keeps N identical pods running. You rarely touch it.

  DEPLOYMENT  manages ReplicaSets to give you rolling updates and
              rollback. This is what you actually write for stateless apps.

  SERVICE     a STABLE virtual IP + DNS name in front of a changing set
              of pods. Solves "pod IPs keep changing".
                ClusterIP     internal only (default)
                NodePort      opens a port on every node
                LoadBalancer  provisions a cloud load balancer
  INGRESS     HTTP(S) routing by host/path into Services, plus TLS.
              One load balancer for many services.

  CONFIGMAP   non-secret configuration, injected as env vars or files
  SECRET      the same, but base64-encoded — ⚠ base64 is NOT encryption.
              Enable encryption at rest and RBAC, or use an external
              secrets manager.

  STATEFULSET for databases and anything needing stable identity and
              persistent per-pod storage (pod-0, pod-1 keep their names
              and volumes across restarts)
  DAEMONSET   exactly one pod per node — log collectors, monitoring agents
  JOB/CRONJOB run to completion, once or on a schedule`,
      },
      {
        type: 'code',
        language: 'yaml',
        title: 'A production-shaped Deployment',
        content: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: 3
  selector:
    matchLabels: { app: api }        # which pods this Deployment owns
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 0              # never drop below 3 healthy
      maxSurge: 1                    # add at most 1 extra during rollout
  template:
    metadata:
      labels: { app: api }           # MUST match the selector above
    spec:
      containers:
        - name: api
          image: myorg/api:1.4.2     # ⚠ pin a version — never :latest
          ports: [{ containerPort: 3000 }]

          # Without requests the scheduler is guessing; without limits
          # one bad pod can starve every neighbour on the node.
          resources:
            requests: { cpu: "100m", memory: "128Mi" }   # scheduling guarantee
            limits:   { cpu: "500m", memory: "512Mi" }   # hard cap

          # readiness gates TRAFFIC; liveness triggers RESTART.
          readinessProbe:
            httpGet: { path: /readyz, port: 3000 }
            initialDelaySeconds: 5
            periodSeconds: 5
          livenessProbe:
            httpGet: { path: /healthz, port: 3000 }
            initialDelaySeconds: 30   # generous — a slow start must not
            periodSeconds: 10         # cause a restart loop

          env:
            - name: DATABASE_URL
              valueFrom:
                secretKeyRef: { name: api-secrets, key: database-url }
---
apiVersion: v1
kind: Service
metadata:
  name: api
spec:
  selector: { app: api }             # matches pods by LABEL, not by name
  ports: [{ port: 80, targetPort: 3000 }]`,
      },
      {
        type: 'code',
        language: 'bash',
        title: 'Debugging, in the order you should try things',
        content: `kubectl get pods                      # STATUS is the first clue
kubectl describe pod api-7d4f-x2k     # EVENTS at the bottom — read these first
kubectl logs api-7d4f-x2k             # current container
kubectl logs api-7d4f-x2k --previous  # the one that just crashed ← key for CrashLoopBackOff
kubectl exec -it api-7d4f-x2k -- sh   # shell inside
kubectl port-forward svc/api 8080:80  # reach it locally, bypassing ingress

# WHAT THE STATUSES ACTUALLY MEAN
#   Pending           unschedulable. describe says why: insufficient CPU/memory,
#                     no node matches a nodeSelector, or a PVC is unbound.
#   ImagePullBackOff  wrong image name/tag, or missing registry credentials
#   CrashLoopBackOff  the container starts and exits repeatedly.
#                     --previous logs tell you why. Usually a missing env
#                     var, a failed dependency at boot, or an OOM kill.
#   OOMKilled         exceeded its memory limit. Raise the limit or fix
#                     the leak — check describe for the exit code 137.
#   Running but 0/1   the READINESS probe is failing, so it gets no traffic.
#   Terminating stuck a finalizer or a pod not honouring SIGTERM

kubectl rollout status deployment/api
kubectl rollout undo deployment/api   # instant rollback to the previous ReplicaSet
kubectl get events --sort-by=.metadata.creationTimestamp | tail -20`,
      },
      {
        type: 'warning',
        title: 'Never use :latest in a Deployment',
        content: 'It makes rollouts non-reproducible: two pods created minutes apart can run different code, rollback has nothing distinct to return to, and you cannot tell what is actually deployed. Pin an immutable tag or a digest — this is one of the most common production mistakes.',
      },
      {
        type: 'tip',
        title: 'The readiness/liveness distinction, again',
        content: 'Getting these backwards is the classic Kubernetes outage. A liveness probe that checks the database restarts every pod when the database blips — turning a dependency hiccup into a full outage. Liveness = "am I wedged, restart me". Readiness = "can I serve right now, send or withhold traffic".',
      },
      {
        type: 'keypoints',
        items: [
          'Kubernetes is declarative: controllers continuously reconcile actual state toward desired state.',
          'Pods are disposable and their IPs change; a Service provides the stable address.',
          'Deployments manage ReplicaSets to give rolling updates and one-command rollback.',
          'Requests drive scheduling; limits cap consumption and trigger OOM kills.',
          'Readiness gates traffic, liveness triggers restarts — never check dependencies in liveness.',
          'CrashLoopBackOff is diagnosed with `kubectl logs --previous`; Pending is diagnosed with `describe`.',
          'Secrets are base64, not encrypted — pair with encryption at rest and RBAC.',
        ],
      },
    ],
    exercises: [
      {
        id: 'devops-k8s-ex1',
        title: 'Implement the Reconciliation Loop',
        description: 'Model what a ReplicaSet controller does. reconcile(desired, actual) takes the desired replica count and an array of pod names currently running. Return { toCreate, toDelete } where toCreate is how many pods to start and toDelete is an array of pod names to remove (take them from the END of the list). Only one of the two is ever non-empty.',
        type: 'coding',
        starterCode: `function reconcile(desired, actual) {
  // too few  -> toCreate = the shortfall, toDelete = []
  // too many -> toDelete = the surplus taken from the END, toCreate = 0
}`,
        solution: `function reconcile(desired, actual) {
  if (actual.length < desired) {
    return { toCreate: desired - actual.length, toDelete: [] };
  }
  if (actual.length > desired) {
    return { toCreate: 0, toDelete: actual.slice(desired) };
  }
  return { toCreate: 0, toDelete: [] };
}`,
        testCases: [
          {
            input: [3, ['pod-a', 'pod-b']],
            expected: { toCreate: 1, toDelete: [] },
            label: 'A pod died — create a replacement',
          },
          {
            input: [1, ['pod-a', 'pod-b', 'pod-c']],
            expected: { toCreate: 0, toDelete: ['pod-b', 'pod-c'] },
            label: 'Scaled down — remove the surplus',
          },
          {
            input: [2, ['pod-a', 'pod-b']],
            expected: { toCreate: 0, toDelete: [] },
            label: 'Already converged — do nothing',
          },
          {
            input: [2, []],
            expected: { toCreate: 2, toDelete: [] },
            label: 'Cold start',
          },
        ],
        hints: [
          'Compare actual.length against desired — three cases.',
          'slice(desired) gives everything past the desired count.',
          'The "do nothing" case is what the loop returns almost every tick.',
        ],
      },
      {
        id: 'devops-k8s-ex2',
        title: 'Diagnose Pod Status',
        description: 'Turn pod state into an actionable diagnosis. diagnosePod(pod) takes { phase, restarts, ready, exitCode, imagePulled, scheduled } and returns the first matching string: "unschedulable" if scheduled is false; "image_error" if imagePulled is false; "oom_killed" if exitCode is 137; "crash_loop" if restarts > 3; "not_ready" if phase is "Running" and ready is false; otherwise "healthy".',
        type: 'coding',
        starterCode: `function diagnosePod(pod) {
  // unschedulable -> image_error -> oom_killed -> crash_loop -> not_ready -> healthy
}`,
        solution: `function diagnosePod(pod) {
  if (!pod.scheduled) return 'unschedulable';
  if (!pod.imagePulled) return 'image_error';
  if (pod.exitCode === 137) return 'oom_killed';
  if (pod.restarts > 3) return 'crash_loop';
  if (pod.phase === 'Running' && !pod.ready) return 'not_ready';
  return 'healthy';
}`,
        testCases: [
          {
            input: [{ phase: 'Pending', restarts: 0, ready: false, exitCode: 0, imagePulled: true, scheduled: false }],
            expected: 'unschedulable',
            label: 'Pending — no node has room',
          },
          {
            input: [{ phase: 'Running', restarts: 1, ready: true, exitCode: 137, imagePulled: true, scheduled: true }],
            expected: 'oom_killed',
            label: 'Exit code 137 is always OOM',
          },
          {
            input: [{ phase: 'Running', restarts: 8, ready: false, exitCode: 1, imagePulled: true, scheduled: true }],
            expected: 'crash_loop',
            label: 'Repeated restarts',
          },
          {
            input: [{ phase: 'Running', restarts: 0, ready: false, exitCode: 0, imagePulled: true, scheduled: true }],
            expected: 'not_ready',
            label: 'Running but readiness failing — gets no traffic',
          },
          {
            input: [{ phase: 'Running', restarts: 0, ready: true, exitCode: 0, imagePulled: true, scheduled: true }],
            expected: 'healthy',
            label: 'All good',
          },
        ],
        hints: [
          'Return on the first match — the order encodes what to check first.',
          'Exit code 137 = 128 + 9 (SIGKILL), which is what the OOM killer sends.',
          '"Running but 0/1 ready" is the readiness-probe case.',
        ],
      },
    ],
    quiz: [
      {
        question: 'You delete a pod managed by a Deployment and it immediately comes back. Why?',
        options: [
          'The delete command failed',
          'You changed actual state, not desired state — the controller sees fewer replicas than declared and creates a replacement',
          'Pods cannot be deleted',
          'It was restored from a backup',
        ],
        correct: 1,
        explanation: 'Kubernetes is declarative. Your YAML says "3 replicas" and the ReplicaSet controller reconciles toward that continuously. To actually remove it you must change the desired state — scale the Deployment to 0 or delete the Deployment itself.',
      },
      {
        question: 'Why is a Service needed if pods already have IP addresses?',
        options: [
          'Services encrypt traffic between pods',
          'Pod IPs change on every restart or reschedule; a Service gives a stable virtual IP and DNS name that load-balances across whichever pods currently match its label selector',
          'Pods cannot receive network traffic directly',
          'Services are only needed for external access',
        ],
        correct: 1,
        explanation: 'Pods are cattle — replaced rather than repaired, with a new IP each time. Hardcoding pod IPs would break constantly. A Service tracks pods by label and provides one stable endpoint in front of the changing set.',
      },
      {
        type: 'fill_blank',
        question: 'A pod in [BLANK] status is restarting repeatedly — diagnose it with `kubectl logs --previous`. Exit code [BLANK] means the container was OOM-killed for exceeding its memory limit.',
        blanks: ['CrashLoopBackOff', '137'],
        explanation: 'The current container in a crash loop may have no logs yet, so --previous shows the run that actually failed. 137 is 128 + 9 (SIGKILL), which the kernel OOM killer sends when a cgroup memory limit is exceeded.',
      },
      {
        type: 'debug',
        question: 'After deploying this, every pod restarts whenever the database has a brief outage. What is wrong?',
        code: `livenessProbe:
  httpGet:
    path: /healthz     # this endpoint runs "SELECT 1" against the DB
    port: 3000
  periodSeconds: 5
  failureThreshold: 2`,
        options: [
          'failureThreshold is too high',
          'The liveness probe checks a dependency — a database blip fails it on every pod at once, restarting the entire fleet. Dependency checks belong in the readiness probe',
          'periodSeconds should be longer',
          'httpGet should be tcpSocket',
        ],
        correct: 1,
        explanation: 'Liveness answers "is this process wedged?" and its failure means RESTART. Tying it to a shared dependency converts a brief database problem into a full-fleet restart storm, which is far worse. Check the database in readiness — that removes pods from the load balancer without killing them, and they recover automatically.',
      },
    ],
  },

  // ── 2. IaC ─────────────────────────────────────────────────────────────────
  {
    id: 'devops-iac',
    title: 'Infrastructure as Code',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Clicking through a cloud console creates infrastructure nobody can reproduce, review, or reliably rebuild. Infrastructure as Code makes your servers, networks, and databases a versioned artefact in git — reviewed like code, diffed before it changes, and recreated identically in a new region or account.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Declarative vs imperative, and why state exists',
        content: `IMPERATIVE — a sequence of steps
  aws ec2 run-instances --image-id ami-123 --count 3
  Running it twice gives you SIX instances. Not idempotent, and it
  cannot tell you what already exists.

DECLARATIVE — a description of the end state
  resource "aws_instance" "web" { count = 3, ami = "ami-123" }
  Running it repeatedly converges to three. Idempotent.

To do that, Terraform must know what it already created — that is
the STATE FILE: a mapping from your resource names to real cloud IDs.

  terraform plan     compare config <-> state <-> reality, show a diff
  terraform apply    make reality match the config
  terraform destroy  remove everything it manages

⚠ THE STATE FILE IS CRITICAL AND SENSITIVE
  • It contains resource IDs and often SECRETS in plaintext.
    Never commit it to git.
  • Store it REMOTELY (S3 + DynamoDB lock, Terraform Cloud) so the whole
    team shares one state and cannot apply concurrently.
  • Without locking, two simultaneous applies corrupt it and you end up
    with orphaned resources nobody is tracking.
  • Lose it and Terraform no longer knows it owns anything — the next
    apply tries to create duplicates of everything.

DRIFT is what happens when someone changes infrastructure by hand.
  plan shows the difference; you either import the change into config
  or let apply revert it. Detecting drift in CI is a very cheap safeguard.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Terraform in practice',
        content: `# Variables — never hardcode environment specifics
variable "environment" {
  type = string
  validation {
    condition     = contains(["dev", "staging", "prod"], var.environment)
    error_message = "environment must be dev, staging, or prod."
  }
}

# Resources
resource "aws_db_instance" "main" {
  identifier        = "app-\${var.environment}"
  engine            = "postgres"
  instance_class    = var.environment == "prod" ? "db.r6g.large" : "db.t4g.micro"
  allocated_storage = 20

  # Guardrails that have saved real companies:
  deletion_protection      = var.environment == "prod"
  backup_retention_period  = var.environment == "prod" ? 30 : 1
  skip_final_snapshot      = var.environment != "prod"

  lifecycle {
    prevent_destroy = true          # apply cannot delete this, ever
  }
}

# Outputs — values other stacks or humans need
output "db_endpoint" { value = aws_db_instance.main.endpoint }

# MODULES — reusable, versioned components
module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "5.1.0"                 # ⚠ ALWAYS pin. An unpinned module
  cidr    = "10.0.0.0/16"           #   can change under you and destroy
}                                   #   resources on the next apply.

# WORKSPACES or separate state per environment — never one state for all.
# A mistake in dev must not be able to touch prod.

# THE WORKFLOW THAT PREVENTS ACCIDENTS:
#   1. open a PR with the config change
#   2. CI runs "terraform plan" and posts the diff as a comment
#   3. a human reads the plan — this is where you catch
#      "23 to add, 4 to change, 11 to DESTROY"
#   4. merge, then apply from CI (never from a laptop)`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Immutable infrastructure and configuration management',
        content: `MUTABLE (the old way)
  SSH in, apply updates, change configs, restart. Over time every
  server drifts into a unique snowflake nobody can reproduce, and the
  one that has been up for three years is the one you fear rebooting.

IMMUTABLE (the modern default)
  Never modify a running server. Build a new image, deploy it, delete
  the old one. Every server is identical and disposable.
  + Rollback = redeploy the previous image
  + Dev/staging/prod are genuinely the same
  + No configuration drift is possible

TOOL CATEGORIES — people conflate these constantly:
  PROVISIONING       Terraform, CloudFormation, Pulumi
                     create cloud resources (VPCs, databases, clusters)
  CONFIG MANAGEMENT  Ansible, Chef, Puppet
                     configure the inside of a machine
  IMAGE BUILDING     Packer, Docker
                     bake a reusable artefact
  ORCHESTRATION      Kubernetes, ECS
                     run and schedule containers

  A common modern stack: Terraform for the cloud, Docker for the app,
  Kubernetes to run it — and Ansible only where you still have VMs.

GITOPS takes it one step further: a git repo is the single source of
truth, and an agent in the cluster (ArgoCD, Flux) continuously syncs
reality to the repo. Deployment becomes a merge; rollback becomes a
revert; the audit log is git history.`,
      },
      {
        type: 'warning',
        title: 'Read the plan before every apply',
        content: '"Plan: 23 to add, 4 to change, 11 to destroy" — the destroy count is the one that matters. A renamed resource, a changed identifier, or an unpinned module version can silently mean "delete the production database and create a new empty one". Requiring a human to read the plan in a PR is the cheapest safeguard in all of infrastructure.',
      },
      {
        type: 'tip',
        title: 'Never apply from a laptop',
        content: 'Local applies use whatever credentials, tool version, and uncommitted edits that person happens to have. Apply from CI against merged code with a pinned Terraform version, and you get a consistent environment, an audit trail, and no "it worked on my machine" for infrastructure.',
      },
      {
        type: 'keypoints',
        items: [
          'Declarative configuration is idempotent; imperative scripts are not.',
          'The state file maps config to real resources — store it remotely, lock it, never commit it.',
          'Drift is manual change; plan detects it and apply reverts it.',
          'Always pin module and provider versions — an unpinned upgrade can destroy resources.',
          'Separate state per environment so a dev mistake cannot reach prod.',
          'Immutable infrastructure replaces servers instead of patching them, eliminating drift.',
          'Provisioning, config management, image building, and orchestration are distinct categories.',
        ],
      },
    ],
    exercises: [
      {
        id: 'devops-iac-ex1',
        title: 'Summarise a Terraform Plan',
        description: 'Make a plan readable. summarizePlan(changes) takes { resource, action } where action is "create", "update", "destroy", or "noop", and returns { add, change, destroy, destroyed } — the three counts plus an array of resource names being destroyed, in input order. noop is ignored entirely.',
        type: 'coding',
        starterCode: `function summarizePlan(changes) {
  // count create/update/destroy; collect the names being destroyed
}`,
        solution: `function summarizePlan(changes) {
  let add = 0;
  let change = 0;
  let destroy = 0;
  const destroyed = [];

  for (const c of changes) {
    if (c.action === 'create') add++;
    else if (c.action === 'update') change++;
    else if (c.action === 'destroy') {
      destroy++;
      destroyed.push(c.resource);
    }
  }
  return { add, change, destroy, destroyed };
}`,
        testCases: [
          {
            input: [[
              { resource: 'aws_instance.web', action: 'create' },
              { resource: 'aws_db_instance.main', action: 'destroy' },
              { resource: 'aws_s3_bucket.logs', action: 'update' },
              { resource: 'aws_vpc.main', action: 'noop' },
            ]],
            expected: { add: 1, change: 1, destroy: 1, destroyed: ['aws_db_instance.main'] },
            label: 'The destroy list is what you actually read',
          },
          {
            input: [[{ resource: 'a', action: 'noop' }]],
            expected: { add: 0, change: 0, destroy: 0, destroyed: [] },
            label: 'Nothing to do',
          },
          {
            input: [[
              { resource: 'db.prod', action: 'destroy' },
              { resource: 'db.replica', action: 'destroy' },
            ]],
            expected: { add: 0, change: 0, destroy: 2, destroyed: ['db.prod', 'db.replica'] },
            label: 'Stop and read this plan very carefully',
          },
          { input: [[]], expected: { add: 0, change: 0, destroy: 0, destroyed: [] }, label: 'Empty plan' },
        ],
        hints: [
          'One pass with a counter per action type.',
          'Only destroy actions append to the names array.',
          'noop resources are skipped entirely — that is why plans are readable.',
        ],
      },
      {
        id: 'devops-iac-ex2',
        title: 'Block Dangerous Applies',
        description: 'Build a safety gate for CI. checkPlan(plan, protectedResources) takes { destroyed } (an array of resource names) and a list of protected names, and returns { blocked, reasons }. Push "protected resource would be destroyed: <name>" for each destroyed resource that is in the protected list (in destroyed order), and "too many destroys: <n>" if more than 5 resources would be destroyed — appended last. blocked is true if there is any reason.',
        type: 'coding',
        starterCode: `function checkPlan(plan, protectedResources) {
  const reasons = [];
  // protected-resource reasons first, then the bulk-destroy reason
  return { blocked: reasons.length > 0, reasons };
}`,
        solution: `function checkPlan(plan, protectedResources) {
  const reasons = [];
  const protectedSet = new Set(protectedResources);

  for (const name of plan.destroyed) {
    if (protectedSet.has(name)) {
      reasons.push(\`protected resource would be destroyed: \${name}\`);
    }
  }
  if (plan.destroyed.length > 5) {
    reasons.push(\`too many destroys: \${plan.destroyed.length}\`);
  }
  return { blocked: reasons.length > 0, reasons };
}`,
        testCases: [
          {
            input: [{ destroyed: ['aws_db_instance.prod'] }, ['aws_db_instance.prod']],
            expected: {
              blocked: true,
              reasons: ['protected resource would be destroyed: aws_db_instance.prod'],
            },
            label: 'Protected resource blocks the apply',
          },
          {
            input: [{ destroyed: ['a', 'b'] }, ['aws_db_instance.prod']],
            expected: { blocked: false, reasons: [] },
            label: 'Ordinary destroys pass',
          },
          {
            input: [{ destroyed: ['a', 'b', 'c', 'd', 'e', 'f'] }, []],
            expected: { blocked: true, reasons: ['too many destroys: 6'] },
            label: 'Bulk destroy needs a human',
          },
          { input: [{ destroyed: [] }, ['x']], expected: { blocked: false, reasons: [] }, label: 'Nothing destroyed' },
        ],
        hints: [
          'A Set makes the protected lookup O(1).',
          'Add the count reason after the per-resource reasons.',
          'blocked is simply "are there any reasons".',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why must the Terraform state file be stored remotely with locking?',
        options: [
          'To make applies faster',
          'The whole team must share one view of what exists, and locking prevents two concurrent applies from corrupting it and orphaning resources',
          'Because local disks are unreliable',
          'To satisfy compliance requirements',
        ],
        correct: 1,
        explanation: 'State maps your config to real cloud resources. If two people apply simultaneously against separate or unlocked state, both act on stale information — producing duplicated or orphaned resources nothing is tracking. It also contains secrets in plaintext, which is why it must never be committed to git.',
      },
      {
        question: 'What is the single most important line to read in a terraform plan?',
        options: [
          'The number of resources to add',
          'The destroy count and exactly which resources are being destroyed',
          'The provider version',
          'The execution time estimate',
        ],
        correct: 1,
        explanation: 'Additions are usually safe and changes are usually visible in review. Destroys are what delete production databases — often unintentionally, triggered by a renamed resource, a changed identifier, or an unpinned module upgrade. Requiring a human to read the destroy list is the cheapest safeguard available.',
      },
      {
        type: 'fill_blank',
        question: 'Manual changes made outside your config are called [BLANK], which plan detects. [BLANK] infrastructure never patches a running server — it replaces it with a freshly built image.',
        blanks: ['drift', 'Immutable'],
        explanation: 'Drift makes reality diverge from the declared config, so the next apply may revert someone\'s emergency fix. Immutable infrastructure removes the possibility entirely: servers are never modified, so they cannot become unreproducible snowflakes.',
      },
      {
        question: 'Which correctly categorises these tools?',
        options: [
          'Terraform and Ansible do the same job',
          'Terraform provisions cloud resources; Ansible configures the inside of machines; Packer bakes images; Kubernetes orchestrates containers',
          'Kubernetes replaces Terraform',
          'Docker and Terraform are both provisioning tools',
        ],
        correct: 1,
        explanation: 'These layers are frequently conflated. Provisioning creates infrastructure, configuration management sets up what runs inside a machine, image building produces reusable artefacts, and orchestration schedules containers. A modern stack often uses Terraform + Docker + Kubernetes, with Ansible only for remaining VMs.',
      },
    ],
  },

  // ── 3. CLOUD FUNDAMENTALS ──────────────────────────────────────────────────
  {
    id: 'devops-cloud-fundamentals',
    title: 'Cloud Fundamentals — Compute, Storage & Cost',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Cloud providers offer hundreds of services with different names for the same ideas. Underneath there are only a handful of concepts: ways to run code, ways to store bytes, ways to connect them, and a billing model that punishes the uninformed. Learn the concepts and the vendor names become lookup.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The compute spectrum',
        content: `More control ←──────────────────────────────────→ Less operational work

  BARE METAL     your own hardware
  IaaS (VMs)     EC2 / Compute Engine / Azure VMs
                 you manage: OS, patching, scaling, monitoring
  CONTAINERS     ECS, EKS, Cloud Run, Fargate
                 you manage: the image and its config
  PaaS           App Engine, Elastic Beanstalk, Heroku
                 you manage: the code
  SERVERLESS     Lambda, Cloud Functions
                 you manage: one function

SERVERLESS — the real trade-offs, not the marketing
  + no servers to patch, scales to zero, per-request billing
  + genuinely excellent for spiky, event-driven, or infrequent work
  - COLD STARTS: an idle function must be initialised first
    (~100ms-2s depending on runtime and package size)
  - execution time limits (commonly 15 minutes)
  - no in-process state between invocations
  - local development and debugging are harder
  - at sustained high volume it becomes MORE expensive than a VM

  Rule of thumb: bursty or infrequent -> serverless.
  Steady, predictable, high-volume -> containers or VMs.

THE THREE EQUIVALENTS EVERY PROVIDER HAS
                    AWS          GCP              Azure
  object storage    S3           Cloud Storage    Blob Storage
  managed SQL       RDS          Cloud SQL        Azure SQL
  serverless fn     Lambda       Cloud Functions  Functions
  container orch    EKS/ECS      GKE              AKS
  queue             SQS          Pub/Sub          Service Bus
  CDN               CloudFront   Cloud CDN        Front Door`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Storage, regions, and availability zones',
        content: `STORAGE TYPES — picking the wrong one is a common and costly error
  OBJECT (S3)      immutable-ish blobs by key. Infinitely scalable, cheap,
                   HTTP access, versioning, lifecycle rules.
                   For: images, backups, logs, static sites, data lakes.
                   NOT a filesystem — you cannot append or seek efficiently.
  BLOCK (EBS)      a virtual disk attached to ONE instance. Low latency.
                   For: databases, anything needing a real filesystem.
  FILE (EFS/NFS)   a shared filesystem many instances can mount.
                   For: legacy apps expecting shared files. Slower, pricier.

  STORAGE CLASSES trade retrieval cost against storage cost:
    Standard -> Infrequent Access -> Glacier -> Deep Archive
    Lifecycle rules move objects automatically. Logs nobody reads after
    30 days sitting in Standard is one of the most common wastes.

REGIONS AND AVAILABILITY ZONES
  REGION  a geographic area (us-east-1). Choose for latency to users,
          data residency law, and price — regions differ in cost.
  AZ      an isolated datacenter within a region. Separate power,
          cooling, and network.

  ⚠ MULTI-AZ IS THE BASELINE FOR PRODUCTION. A single AZ is a single
    point of failure, and AZ outages happen regularly.
    Multi-REGION is far harder (data replication, consistency, cost) and
    only justified by genuine global latency or regulatory needs.

  Design assuming instances vanish without warning. They do.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Where the money actually goes',
        content: `THE COST TRAPS, roughly in order of how often they surprise people:

  1. EGRESS (data transfer OUT)
     Inbound is usually free. Outbound to the internet is NOT, and
     cross-AZ traffic is charged too. A chatty microservice architecture
     spread across AZs can spend more on data transfer than on compute.
     A CDN in front of static assets often cuts this dramatically.

  2. IDLE RESOURCES
     Unattached volumes, old snapshots, forgotten load balancers,
     dev environments running at the weekend, orphaned NAT gateways.
     These bill continuously and nobody notices for months.

  3. OVERPROVISIONING
     Instances sized for a peak that never comes. Right-sizing from
     actual utilisation metrics routinely saves 30-50%.

  4. THE WRONG STORAGE CLASS
     Terabytes of old logs in Standard instead of Glacier.

  5. NAT GATEWAY / managed service base fees
     Charged per hour AND per GB. Easy to run several by accident.

PRICING MODELS
  On-demand   full price, no commitment. Fine for spiky or unknown load.
  Reserved /  1-3 year commitment for 30-70% off. For your steady baseline.
  Savings Plans
  Spot        up to 90% off, but can be reclaimed with ~2 minutes notice.
              Excellent for batch, CI runners, and fault-tolerant workers.
              Never for a stateful database.

  A common healthy pattern: reserved capacity for the baseline,
  on-demand for normal variation, spot for batch.

CONTROLS WORTH SETTING ON DAY ONE
  • Billing alerts at several thresholds
  • Mandatory tags (owner, environment, service) so cost is attributable
  • Auto-shutdown for dev/staging outside working hours
  • A budget with an actual alert, not just a number in a document`,
      },
      {
        type: 'warning',
        title: 'The shared responsibility model',
        content: 'The provider secures the cloud; you secure what you put in it. AWS will not stop you making an S3 bucket public, using a weak IAM policy, or leaving a database open to 0.0.0.0/0. Nearly every headline "cloud breach" is a customer misconfiguration, not a provider failure.',
      },
      {
        type: 'tip',
        title: 'Tag everything from day one',
        content: 'Without owner/environment/service tags, a surprising bill is a forensic investigation. With them, cost allocation is a filter. Retrofitting tags across hundreds of existing resources is miserable, so enforce them in Terraform and reject untagged resources in CI.',
      },
      {
        type: 'keypoints',
        items: [
          'Compute is a spectrum from bare metal to serverless, trading control against operational work.',
          'Serverless suits bursty and infrequent workloads; sustained high volume is cheaper on containers or VMs.',
          'Object storage is for blobs, block storage for filesystems and databases, file storage for shared mounts.',
          'Multi-AZ is the production baseline; multi-region is a much larger commitment.',
          'Egress and idle resources are the two costs that most often surprise people.',
          'Reserved capacity for baseline, on-demand for variation, spot for fault-tolerant batch.',
          'Shared responsibility: the provider secures the infrastructure, you secure your configuration.',
        ],
      },
    ],
    exercises: [
      {
        id: 'devops-cloud-ex1',
        title: 'Serverless vs Always-On Cost Crossover',
        description: 'Find where serverless stops being cheaper. cheaperOption(requestsPerMonth, msPerRequest, vmMonthlyCost) computes serverless cost as requests × (msPerRequest / 1000) × 0.00001667 (per GB-second at 1GB) plus requests × 0.0000002 (per-request fee), rounded to 2 decimals. Return { serverlessCost, cheaper } where cheaper is "serverless" if it costs less than vmMonthlyCost, otherwise "vm" (ties favour the vm).',
        type: 'coding',
        starterCode: `function cheaperOption(requestsPerMonth, msPerRequest, vmMonthlyCost) {
  // compute = requests * (ms/1000) * 0.00001667
  // requestFee = requests * 0.0000002
  // round the total to 2dp, then compare
}`,
        solution: `function cheaperOption(requestsPerMonth, msPerRequest, vmMonthlyCost) {
  const compute = requestsPerMonth * (msPerRequest / 1000) * 0.00001667;
  const requestFee = requestsPerMonth * 0.0000002;
  const serverlessCost = Math.round((compute + requestFee) * 100) / 100;
  return {
    serverlessCost,
    cheaper: serverlessCost < vmMonthlyCost ? 'serverless' : 'vm',
  };
}`,
        testCases: [
          {
            input: [100000, 200, 50],
            expected: { serverlessCost: 0.35, cheaper: 'serverless' },
            label: 'Low volume — serverless wins easily',
          },
          {
            input: [50000000, 200, 50],
            expected: { serverlessCost: 176.7, cheaper: 'vm' },
            label: 'High sustained volume — the VM is cheaper',
          },
          {
            input: [0, 200, 50],
            expected: { serverlessCost: 0, cheaper: 'serverless' },
            label: 'Scale to zero costs nothing',
          },
        ],
        hints: [
          'Convert milliseconds to seconds before multiplying.',
          'Add both the compute and per-request components before rounding.',
          'The crossover is the whole point — serverless is not universally cheaper.',
        ],
      },
      {
        id: 'devops-cloud-ex2',
        title: 'Find Wasted Cloud Spend',
        description: 'Audit resources for waste. findWaste(resources) takes { name, type, attached, monthlyCost, lastAccessedDays } and returns { wasted, totalMonthly } — an array of names and their combined cost. A resource is wasted if: type is "volume" and attached is false; OR type is "snapshot" and lastAccessedDays > 90; OR type is "loadbalancer" and attached is false. Preserve input order; round totalMonthly to 2 decimals.',
        type: 'coding',
        starterCode: `function findWaste(resources) {
  // unattached volumes, stale snapshots (>90 days), unattached load balancers
}`,
        solution: `function findWaste(resources) {
  const wasted = [];
  let total = 0;

  for (const r of resources) {
    const isWaste =
      (r.type === 'volume' && !r.attached) ||
      (r.type === 'snapshot' && r.lastAccessedDays > 90) ||
      (r.type === 'loadbalancer' && !r.attached);
    if (isWaste) {
      wasted.push(r.name);
      total += r.monthlyCost;
    }
  }
  return { wasted, totalMonthly: Math.round(total * 100) / 100 };
}`,
        testCases: [
          {
            input: [[
              { name: 'vol-old', type: 'volume', attached: false, monthlyCost: 8.5, lastAccessedDays: 10 },
              { name: 'vol-live', type: 'volume', attached: true, monthlyCost: 8.5, lastAccessedDays: 0 },
            ]],
            expected: { wasted: ['vol-old'], totalMonthly: 8.5 },
            label: 'Unattached volume still bills',
          },
          {
            input: [[
              { name: 'snap-2023', type: 'snapshot', attached: false, monthlyCost: 2.25, lastAccessedDays: 400 },
              { name: 'snap-new', type: 'snapshot', attached: false, monthlyCost: 2.25, lastAccessedDays: 5 },
            ]],
            expected: { wasted: ['snap-2023'], totalMonthly: 2.25 },
            label: 'Only the stale snapshot counts',
          },
          {
            input: [[
              { name: 'lb-dead', type: 'loadbalancer', attached: false, monthlyCost: 18, lastAccessedDays: 200 },
              { name: 'vol-x', type: 'volume', attached: false, monthlyCost: 4, lastAccessedDays: 1 },
            ]],
            expected: { wasted: ['lb-dead', 'vol-x'], totalMonthly: 22 },
            label: 'Multiple waste types',
          },
          { input: [[]], expected: { wasted: [], totalMonthly: 0 }, label: 'Nothing to audit' },
        ],
        hints: [
          'Build one boolean combining the three rules with OR.',
          'Accumulate cost only for wasted resources.',
          'Round once at the end, not per resource.',
        ],
      },
    ],
    quiz: [
      {
        question: 'When does serverless become MORE expensive than an always-on container?',
        options: [
          'It never does — serverless is always cheaper',
          'At sustained high volume, where per-request billing exceeds the flat cost of a continuously running instance',
          'Only when using more than one region',
          'When the function exceeds 128MB of memory',
        ],
        correct: 1,
        explanation: 'Serverless bills per invocation and per GB-second, which is excellent when traffic is spiky or scales to zero. Under steady heavy load a reserved instance running continuously is often several times cheaper — plus you avoid cold starts. Match the model to the traffic shape.',
      },
      {
        question: 'A team is shocked by a large data transfer bill. What is the most likely cause?',
        options: [
          'Storing too much data',
          'Egress — traffic leaving to the internet or crossing availability zones, which chatty cross-AZ services generate constantly',
          'Too many API calls',
          'Using the wrong region',
        ],
        correct: 1,
        explanation: 'Inbound transfer is typically free, so people forget outbound is not — and cross-AZ traffic is billed as well. Microservices chatting across AZs can exceed their own compute cost. A CDN for static assets and AZ-aware routing are the usual fixes.',
      },
      {
        type: 'fill_blank',
        question: 'Deploying across multiple [BLANK] within a region is the production baseline for availability. [BLANK] instances cost up to 90% less but can be reclaimed with about two minutes notice, making them ideal for batch work.',
        blanks: ['availability zones', 'Spot'],
        explanation: 'AZs are physically isolated datacenters, so spreading across them survives the AZ failures that occur regularly. Spot capacity is the provider\'s spare inventory — enormous savings for anything fault-tolerant and restartable, and completely unsuitable for stateful databases.',
      },
      {
        question: 'Under the shared responsibility model, who is responsible for a public S3 bucket leaking customer data?',
        options: [
          'The cloud provider — it is their storage service',
          'You — the provider secures the infrastructure, but access configuration is entirely the customer\'s responsibility',
          'It is split evenly',
          'Whoever created the bucket, personally',
        ],
        correct: 1,
        explanation: 'The provider guarantees the security OF the cloud (hardware, hypervisor, physical access). Security IN the cloud — IAM policies, bucket permissions, security groups, encryption choices — is yours. Almost every major "cloud breach" has been a customer misconfiguration.',
      },
    ],
  },

  // ── 4. OBSERVABILITY ───────────────────────────────────────────────────────
  {
    id: 'devops-observability',
    title: 'Monitoring, Logging & Alerting',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Monitoring tells you a system is broken. Observability lets you work out WHY without shipping new code to find out. The difference matters most at 3am, and the gap between a team that can debug production and one that cannot is almost entirely instrumentation decided long before the incident.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The three pillars, and what each is for',
        content: `METRICS — numbers over time, cheap to store, cheap to query
  http_requests_total{status="500", route="/api/orders"}  1247
  + Aggregate cheaply, retain for years, ideal for alerting and trends
  - Cannot answer "what happened to THIS request?"
  ⚠ CARDINALITY IS THE TRAP. Every unique label combination is a
    separate time series. Adding user_id as a label to a metric with
    a million users creates a million series and will take down your
    metrics backend. Labels must be LOW cardinality: status, route,
    region — never ids, emails, or URLs with parameters baked in.

LOGS — discrete events with full context
  {"level":"error","event":"payment_failed","userId":"u_88",
   "orderId":"o_41","errorCode":"CARD_DECLINED","requestId":"req_9f3"}
  + Complete detail, searchable, good for forensics
  - Expensive at volume; sampling or retention limits are usually needed

TRACES — one request's journey across every service
  request 9f3a  ──────────────────────────────── 840ms
    api-gateway    ─────                            15ms
    auth-service       ────                         22ms
    order-service          ───────────────────     780ms
      db.query                 ─────────           310ms
      inventory-svc                     ────────   450ms  ← the culprit
  + Immediately shows WHERE the time went in a distributed system
  - Needs context propagation through every service and client

  Metrics tell you something is wrong. Traces tell you where.
  Logs tell you why.

THE FOUR GOLDEN SIGNALS (Google SRE) — monitor these for every service:
  LATENCY       how long requests take (p50/p95/p99 — never the mean,
                and track failed requests separately: a fast 500 would
                otherwise flatter your latency)
  TRAFFIC       requests per second
  ERRORS        rate of failures
  SATURATION    how full the constrained resource is (CPU, memory,
                connection pool, queue depth)

  RED (Rate, Errors, Duration) for services;
  USE (Utilization, Saturation, Errors) for resources.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'SLIs, SLOs, and error budgets',
        content: `SLI  Service Level INDICATOR — the measurement
     "proportion of requests served in under 300ms"

SLO  Service Level OBJECTIVE — your internal target
     "99.9% of requests under 300ms over 30 days"

SLA  Service Level AGREEMENT — the contractual promise, with penalties
     Always looser than your SLO, so you find out before the customer does.

WHAT 99.9% ACTUALLY ALLOWS (per 30 days):
     99%      7.2 hours of downtime
     99.9%    43 minutes        ← a sensible default for most services
     99.99%   4.3 minutes       ← expensive: needs multi-region, heavy automation
     99.999%  26 seconds        ← almost nobody genuinely needs this

ERROR BUDGET = 100% - SLO. At 99.9% you may "spend" 43 minutes of
failure per month. This reframes reliability as a budget rather than
a moral failing:
  • Budget remaining -> ship features, take risks, deploy often
  • Budget exhausted -> freeze features, spend the sprint on reliability
It converts "how fast should we move?" from an argument into arithmetic.

ALERTING RULES THAT KEEP TEAMS SANE
  ✓ Alert on SYMPTOMS users feel (error rate up, latency up), not
    causes (CPU at 80% — which may be completely fine)
  ✓ Every alert must be ACTIONABLE and have a runbook. If the responder
    can only acknowledge it, it should be a dashboard, not a page.
  ✓ Alert on burn RATE, not instantaneous values — "we will exhaust the
    monthly error budget in 2 hours at this rate" beats "one 500 occurred"
  ✗ Alerting on everything. Alert fatigue means real pages get ignored,
    and that is how outages get missed.

  The test: if an alert fires at 3am and the responder's correct action
  is "nothing", delete that alert.`,
      },
      {
        type: 'warning',
        title: 'High-cardinality labels will take down your metrics system',
        content: 'A metric with a user_id, session_id, or full URL label creates one time series per unique value. Prometheus holds series in memory — a million-user label is an outage in your monitoring, right when you need it. Put high-cardinality identifiers in logs and traces, never in metric labels.',
      },
      {
        type: 'tip',
        title: 'Correlate with one id',
        content: 'Generate a request id at the edge, put it in every log line, attach it to the trace, and return it in error responses. A user reports a failure, quotes the id, and you have the complete cross-service story in one query. This single practice does more for debuggability than any dashboard.',
      },
      {
        type: 'keypoints',
        items: [
          'Metrics aggregate cheaply, logs give detail, traces show where time went in a distributed call.',
          'Keep metric labels low-cardinality — ids belong in logs and traces.',
          'Four golden signals: latency, traffic, errors, saturation.',
          'SLI measures, SLO is the internal target, SLA is the contractual promise (always looser).',
          '99.9% allows about 43 minutes of downtime per 30 days.',
          'The error budget turns reliability into a spendable resource that governs release pace.',
          'Alert on user-visible symptoms and burn rate; every alert needs an action and a runbook.',
        ],
      },
    ],
    exercises: [
      {
        id: 'devops-obs-ex1',
        title: 'Compute an Error Budget',
        description: 'Turn an SLO into minutes. errorBudget(sloPercent, periodDays, actualFailedMinutes) returns { budgetMinutes, usedPercent, exhausted }. budgetMinutes is (100 - sloPercent) / 100 × periodDays × 24 × 60, rounded to 1 decimal. usedPercent is actualFailedMinutes / budgetMinutes × 100, rounded to 1 decimal. exhausted is true when actualFailedMinutes >= budgetMinutes.',
        type: 'coding',
        starterCode: `function errorBudget(sloPercent, periodDays, actualFailedMinutes) {
  // budget = (100 - slo)/100 * days * 24 * 60
}`,
        solution: `function errorBudget(sloPercent, periodDays, actualFailedMinutes) {
  const totalMinutes = periodDays * 24 * 60;
  const budgetMinutes = Math.round(((100 - sloPercent) / 100) * totalMinutes * 10) / 10;
  const usedPercent = budgetMinutes === 0
    ? 0
    : Math.round((actualFailedMinutes / budgetMinutes) * 1000) / 10;
  return {
    budgetMinutes,
    usedPercent,
    exhausted: actualFailedMinutes >= budgetMinutes,
  };
}`,
        testCases: [
          {
            input: [99.9, 30, 20],
            expected: { budgetMinutes: 43.2, usedPercent: 46.3, exhausted: false },
            label: '99.9% over 30 days = 43.2 minutes',
          },
          {
            input: [99.9, 30, 50],
            expected: { budgetMinutes: 43.2, usedPercent: 115.7, exhausted: true },
            label: 'Budget blown — freeze features',
          },
          {
            input: [99, 30, 100],
            expected: { budgetMinutes: 432, usedPercent: 23.1, exhausted: false },
            label: '99% is far more forgiving',
          },
          {
            input: [99.99, 30, 0],
            expected: { budgetMinutes: 4.3, usedPercent: 0, exhausted: false },
            label: 'Four nines leaves almost no room',
          },
        ],
        hints: [
          'Total minutes in the period first, then the allowed fraction.',
          'Round to ONE decimal: Math.round(x * 10) / 10.',
          'For usedPercent, multiply by 100 then round to 1dp — hence * 1000 / 10.',
        ],
      },
      {
        id: 'devops-obs-ex2',
        title: 'Detect Metric Cardinality Explosions',
        description: 'Protect the metrics backend. checkCardinality(metrics, maxSeries) takes { name, labels } where labels is an object of label -> number of distinct values. Total series for a metric is the PRODUCT of its label value counts (1 if it has no labels). Return an array of "<name>: <series>" strings for every metric whose series count exceeds maxSeries, in input order.',
        type: 'coding',
        starterCode: `function checkCardinality(metrics, maxSeries) {
  // series = product of all label value counts; no labels -> 1
}`,
        solution: `function checkCardinality(metrics, maxSeries) {
  const offenders = [];
  for (const m of metrics) {
    const counts = Object.values(m.labels ?? {});
    const series = counts.reduce((acc, n) => acc * n, 1);
    if (series > maxSeries) offenders.push(\`\${m.name}: \${series}\`);
  }
  return offenders;
}`,
        testCases: [
          {
            input: [[{ name: 'http_requests', labels: { status: 5, route: 20 } }], 1000],
            expected: [],
            label: '100 series is fine',
          },
          {
            input: [[{ name: 'http_requests', labels: { status: 5, user_id: 1000000 } }], 1000],
            expected: ['http_requests: 5000000'],
            label: 'user_id as a label — the classic outage',
          },
          {
            input: [[{ name: 'up', labels: {} }], 10],
            expected: [],
            label: 'No labels means one series',
          },
          {
            input: [[
              { name: 'a', labels: { x: 2000 } },
              { name: 'b', labels: { y: 3 } },
            ], 1000],
            expected: ['a: 2000'],
            label: 'Only the offender is reported',
          },
        ],
        hints: [
          'Object.values gives the per-label counts.',
          'reduce with an initial value of 1 handles the empty-labels case.',
          'The second test is why you never label a metric with a user id.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why should you never use user_id as a Prometheus metric label?',
        options: [
          'It violates privacy regulations',
          'Every unique label combination creates a separate time series, so a million users means a million series — which will exhaust memory and take down your metrics system',
          'Labels must be numeric',
          'It makes queries return the wrong values',
        ],
        correct: 1,
        explanation: 'Cardinality is the product of all label value counts. High-cardinality identifiers belong in logs and traces, which are designed for detail; metrics are for low-cardinality aggregates like status code, route, and region. Losing your monitoring during an incident is the worst possible time for it.',
      },
      {
        question: 'An SLO of 99.9% over 30 days allows roughly how much downtime, and what is that budget for?',
        options: [
          '7 hours — it is a hard limit that must never be used',
          'About 43 minutes — the error budget is spendable: while it remains you ship features, and when it is exhausted you prioritise reliability',
          '4 minutes — it should be treated as an SLA',
          '26 seconds — reserved for planned maintenance',
        ],
        correct: 1,
        explanation: '0.1% of 43,200 minutes is 43.2 minutes. Framing it as a budget converts reliability arguments into arithmetic: budget remaining means it is safe to move fast, budget exhausted means the next sprint is reliability work.',
      },
      {
        type: 'fill_blank',
        question: 'The four golden signals are latency, traffic, errors, and [BLANK]. Alerts should fire on user-visible [BLANK] rather than on causes like CPU usage.',
        blanks: ['saturation', 'symptoms'],
        explanation: 'Saturation measures how full the most constrained resource is — often the earliest warning. Alerting on causes produces noise (80% CPU may be perfectly healthy) while alerting on symptoms catches every path to a bad user experience, including ones you never anticipated.',
      },
      {
        question: 'A distributed request takes 3 seconds and you need to know which service is responsible. Which pillar answers this fastest?',
        options: [
          'Metrics — check the latency graph',
          'Traces — a trace breaks one request into per-service spans and shows exactly where the time went',
          'Logs — grep every service',
          'Dashboards — watch them during the next occurrence',
        ],
        correct: 1,
        explanation: 'Metrics tell you latency rose but not where; logs require correlating across services by hand. A distributed trace shows the request as a waterfall of spans, making a 450ms inventory call inside a 780ms order call immediately visible.',
      },
    ],
  },

  // ── 5. NETWORKING & LOAD BALANCING ─────────────────────────────────────────
  {
    id: 'devops-networking',
    title: 'Cloud Networking & Load Balancing',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Every production system sits behind a load balancer inside a private network. Getting this layer wrong produces the most frustrating class of bug — the one where the application code is perfect and requests still fail, time out, or reach the wrong place.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'VPCs, subnets, and the two firewalls',
        content: `A VPC is your private, isolated network in the cloud.

  VPC  10.0.0.0/16                        (65,536 addresses)
  ├── PUBLIC subnet   10.0.1.0/24         route to Internet Gateway
  │     load balancers, NAT gateway, bastion
  └── PRIVATE subnet  10.0.2.0/24         NO route to the internet
        app servers, databases

  ⚠ The ONLY thing that makes a subnet "public" is a route to an
    Internet Gateway. There is no checkbox called public.

  Private instances reach OUT via a NAT gateway (for package updates,
  API calls) but nothing on the internet can initiate a connection to
  them. Databases belong here, always.

  Spread subnets across AVAILABILITY ZONES: 10.0.1.0/24 in az-a,
  10.0.11.0/24 in az-b. A load balancer needs a subnet in each AZ it serves.

TWO LAYERS OF FIREWALL — people constantly confuse these:

  SECURITY GROUP (instance level)
    STATEFUL — allow inbound and the reply is automatically permitted
    ALLOW rules only; there is no deny
    Can reference ANOTHER security group as its source, which is the
    single most useful feature:
        db-sg allows 5432 from app-sg
    Now any instance in app-sg can reach the database, and you never
    maintain a list of IPs.

  NETWORK ACL (subnet level)
    STATELESS — you must allow the return traffic explicitly, which is
    why an inbound-only NACL rule mysteriously breaks everything
    Has both allow AND deny rules, evaluated in numbered order
    Use for coarse subnet-wide blocks; security groups for everything else

  Default posture: deny all inbound, allow only what is needed, and
  never 0.0.0.0/0 on a database port. "Works from my laptop" is not a
  reason to open it to the world.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Load balancing',
        content: `LAYER 4 (TCP)                    LAYER 7 (HTTP)
  routes by IP and port            reads the request: host, path, headers
  extremely fast, protocol-blind   can route /api -> service A
  no TLS termination                 terminates TLS, adds headers,
                                     rewrites paths, does sticky sessions
  use for: raw TCP, databases,     use for: web traffic (the usual choice)
  when you need every last μs

ALGORITHMS
  round robin        even rotation. Fine when requests are uniform.
  least connections  send to the least busy backend. Better when request
                     durations vary a lot — the usual best default.
  IP hash            same client always hits the same backend.
                     Gives stickiness without cookies, but breaks even
                     distribution and rebalances badly when a node dies.
  weighted           send more traffic to bigger instances, or 5% to a
                     canary deployment.

HEALTH CHECKS ARE THE POINT OF A LOAD BALANCER
  It removes unhealthy backends automatically — but only if configured
  properly:
    • Check a REAL endpoint, not "/" returning a static 200. An app
      whose database is down often still serves "/".
    • Interval and threshold: too aggressive removes healthy instances
      during a GC pause; too slow keeps sending traffic to a dead one.
    • A slow-starting app needs a grace period, or it is killed before
      it ever becomes ready.

CONNECTION DRAINING (deregistration delay)
  On deploy or scale-in, stop sending NEW requests to an instance but
  let in-flight ones finish. Without it, every deploy produces 502s.
  This is the load balancer half of graceful shutdown — the application
  must also handle SIGTERM.

X-FORWARDED-FOR
  Behind a load balancer, the source IP your app sees is the balancer's.
  The real client IP is in X-Forwarded-For. Rate limiting or geo-blocking
  on the wrong one means you throttle your own load balancer — and
  trusting the header blindly lets clients spoof it, so only trust it
  from known proxies (in Express: app.set("trust proxy", 1)).`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'DNS and TLS, operationally',
        content: `DNS RECORDS worth knowing
  A       name -> IPv4          AAAA  name -> IPv6
  CNAME   name -> another name  (cannot exist at the zone apex)
  ALIAS   provider-specific apex alternative to CNAME
  MX      mail    TXT  verification, SPF/DKIM    NS  delegation

TTL IS A DEPLOYMENT CONSTRAINT
  A 24-hour TTL means a failover can take a day to propagate for some
  clients. Lower the TTL to ~60s BEFORE a planned migration, then raise
  it afterwards. Doing it during an incident is too late — the old value
  is already cached everywhere.
  And some resolvers and JVMs ignore TTL entirely and cache forever.

TLS TERMINATION
  Usually at the load balancer, so backends speak plain HTTP inside the
  VPC. Simpler certificate management and less CPU on app servers.
  For regulated environments, re-encrypt to the backend as well.

  ⚠ CERTIFICATE EXPIRY is a genuinely common outage cause. Automate
    renewal (ACM, cert-manager, certbot) AND alert 30 days out —
    automation fails silently more often than people expect.

  HSTS tells browsers to always use HTTPS. Powerful and hard to undo:
  once sent with a long max-age, browsers refuse plain HTTP for that
  duration. Start with a short max-age.

CDN
  Caches static assets at edge locations near users. Cuts latency and
  egress cost dramatically. Cache-Control governs what is cached and
  for how long; be careful never to cache authenticated responses at
  a shared edge — that leaks one user's data to another.`,
      },
      {
        type: 'warning',
        title: 'Never expose a database to 0.0.0.0/0',
        content: 'Managed databases with public endpoints and permissive security groups are found and attacked within minutes by automated scanners. Databases belong in a private subnet, reachable only from the application security group. If you need access from a laptop, use a bastion host or a VPN — not an open port.',
      },
      {
        type: 'tip',
        title: 'Reference security groups, not IP ranges',
        content: 'Writing `allow 5432 from app-sg` instead of a CIDR block means the rule keeps working as instances scale, restart, and change IPs. It is self-documenting, survives autoscaling, and removes an entire category of "it broke after we scaled" incidents.',
      },
      {
        type: 'keypoints',
        items: [
          'A subnet is public only because it has a route to an internet gateway; databases belong in private subnets.',
          'Security groups are stateful, allow-only, and can reference other security groups; NACLs are stateless and need explicit return rules.',
          'Layer 4 balances on IP/port; layer 7 reads HTTP and can route by host and path.',
          'Least connections is usually the better default when request durations vary.',
          'Health checks must hit a real endpoint, and connection draining prevents deploy-time 502s.',
          'Behind a proxy the client IP is in X-Forwarded-For — trust it only from known proxies.',
          'Lower DNS TTL before a planned migration, and automate plus alert on certificate renewal.',
        ],
      },
    ],
    exercises: [
      {
        id: 'devops-net-ex1',
        title: 'Evaluate Security Group Rules',
        description: 'Implement stateful security group evaluation. isAllowed(rules, request) takes rules of { port, source } and a request of { port, sourceGroup, sourceIp }. Allow if any rule matches: the port matches AND (rule.source equals request.sourceGroup, OR rule.source is "0.0.0.0/0", OR rule.source equals request.sourceIp). Security groups are allow-only and default-deny, so return false when nothing matches.',
        type: 'coding',
        starterCode: `function isAllowed(rules, request) {
  // port must match, and the source must match a group, the request IP,
  // or the open-to-the-world CIDR
}`,
        solution: `function isAllowed(rules, request) {
  return rules.some(rule =>
    rule.port === request.port &&
    (rule.source === request.sourceGroup ||
     rule.source === '0.0.0.0/0' ||
     rule.source === request.sourceIp)
  );
}`,
        testCases: [
          {
            input: [[{ port: 5432, source: 'app-sg' }], { port: 5432, sourceGroup: 'app-sg', sourceIp: '10.0.2.5' }],
            expected: true,
            label: 'Allowed by security group reference',
          },
          {
            input: [[{ port: 5432, source: 'app-sg' }], { port: 5432, sourceGroup: 'other-sg', sourceIp: '10.0.9.9' }],
            expected: false,
            label: 'Different group — denied',
          },
          {
            input: [[{ port: 443, source: '0.0.0.0/0' }], { port: 443, sourceGroup: 'x', sourceIp: '203.0.113.1' }],
            expected: true,
            label: 'Open to the world (fine for 443, never for 5432)',
          },
          {
            input: [[{ port: 5432, source: 'app-sg' }], { port: 22, sourceGroup: 'app-sg', sourceIp: '10.0.2.5' }],
            expected: false,
            label: 'Wrong port — default deny',
          },
          { input: [[], { port: 80, sourceGroup: 'a', sourceIp: '1.2.3.4' }], expected: false, label: 'No rules means deny' },
        ],
        hints: [
          '.some() gives you "any rule allows it".',
          'Port must match before any source check.',
          'No matching rule means denied — there is no deny rule to write.',
        ],
      },
      {
        id: 'devops-net-ex2',
        title: 'Least-Connections Load Balancing',
        description: 'Implement backend selection. routeRequests(backends, requestCount) takes backends as { name, healthy, connections } and assigns requestCount requests one at a time, each going to the HEALTHY backend with the fewest current connections (ties broken by array order), incrementing its count. Return the final { name, connections } for every backend in input order. If no backend is healthy, return them unchanged.',
        type: 'coding',
        starterCode: `function routeRequests(backends, requestCount) {
  // each request -> healthy backend with the fewest connections
}`,
        solution: `function routeRequests(backends, requestCount) {
  const state = backends.map(b => ({ name: b.name, healthy: b.healthy, connections: b.connections }));

  for (let i = 0; i < requestCount; i++) {
    let target = null;
    for (const b of state) {
      if (!b.healthy) continue;
      if (target === null || b.connections < target.connections) target = b;
    }
    if (target === null) break;   // nothing healthy — nowhere to send
    target.connections++;
  }
  return state.map(b => ({ name: b.name, connections: b.connections }));
}`,
        testCases: [
          {
            input: [[
              { name: 'a', healthy: true, connections: 5 },
              { name: 'b', healthy: true, connections: 2 },
            ], 2],
            expected: [{ name: 'a', connections: 5 }, { name: 'b', connections: 4 }],
            label: 'Both go to the less busy backend until they level',
          },
          {
            input: [[
              { name: 'a', healthy: false, connections: 0 },
              { name: 'b', healthy: true, connections: 3 },
            ], 2],
            expected: [{ name: 'a', connections: 0 }, { name: 'b', connections: 5 }],
            label: 'Unhealthy backend receives nothing',
          },
          {
            input: [[
              { name: 'a', healthy: true, connections: 1 },
              { name: 'b', healthy: true, connections: 1 },
            ], 1],
            expected: [{ name: 'a', connections: 2 }, { name: 'b', connections: 1 }],
            label: 'Tie broken by order',
          },
          {
            input: [[{ name: 'a', healthy: false, connections: 0 }], 3],
            expected: [{ name: 'a', connections: 0 }],
            label: 'Nothing healthy — requests have nowhere to go',
          },
        ],
        hints: [
          'Copy the backends first so you do not mutate the input.',
          'Scan for the minimum among healthy backends on EVERY request.',
          'Strict < keeps the earliest backend on a tie.',
        ],
      },
    ],
    quiz: [
      {
        question: 'What actually makes a subnet "public"?',
        options: [
          'Setting the public flag when creating it',
          'Having a route to an Internet Gateway in its route table',
          'Placing instances with public IPs in it',
          'Opening port 80 in the security group',
        ],
        correct: 1,
        explanation: 'There is no public checkbox. A subnet is public purely because its route table sends 0.0.0.0/0 to an Internet Gateway. Private subnets reach outbound through a NAT gateway but cannot receive inbound connections, which is where databases and application servers belong.',
      },
      {
        question: 'You add an inbound NACL rule allowing port 443, but connections still fail. Why?',
        options: [
          'NACLs do not support HTTPS',
          'NACLs are stateless — the return traffic on ephemeral ports must be allowed explicitly with an outbound rule',
          'The rule number is too high',
          'You must also restart the instances',
        ],
        correct: 1,
        explanation: 'Security groups are stateful, so allowing inbound automatically permits the reply. NACLs evaluate each direction independently, so you must also allow outbound traffic on the ephemeral port range (typically 1024-65535). This asymmetry is a very common source of confusion.',
      },
      {
        type: 'fill_blank',
        question: 'Connection [BLANK] lets in-flight requests finish when an instance is removed, preventing 502s on every deploy. Behind a load balancer the real client IP arrives in the X-[BLANK]-For header.',
        blanks: ['draining', 'Forwarded'],
        explanation: 'Without draining (deregistration delay), the load balancer cuts an instance off mid-request. X-Forwarded-For carries the original client IP since the source IP your app observes is the balancer\'s — but only trust the header from known proxies, or clients can spoof it.',
      },
      {
        question: 'Why prefer referencing another security group over a CIDR range in a rule?',
        options: [
          'CIDR rules are slower to evaluate',
          'It keeps working as instances scale, restart, and change IPs — and it documents intent ("the app tier may reach the database")',
          'Security groups support more ports',
          'CIDR ranges are deprecated',
        ],
        correct: 1,
        explanation: 'Hardcoded IPs break the moment autoscaling replaces an instance. `allow 5432 from app-sg` expresses the actual intent and remains correct through every scaling event — eliminating a whole class of "it broke after we scaled" incidents.',
      },
    ],
  },

  // ── 6. SECRETS & SECURITY ──────────────────────────────────────────────────
  {
    id: 'devops-secrets-security',
    title: 'Secrets, IAM & Supply Chain Security',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Most production breaches are not clever exploits. They are a leaked credential, an over-permissioned role, or a compromised dependency. These are unglamorous, entirely preventable problems, and handling them properly is a large part of what "production-ready" actually means.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Secrets management',
        content: `THE HIERARCHY, worst to best:

  ✗ hardcoded in source            in git forever, visible to everyone
  ✗ committed .env file            same problem, false sense of safety
  ~ environment variables          better, but visible in "ps", in crash
                                   dumps, and often logged by mistake
  ✓ secrets manager                AWS Secrets Manager, Vault, GCP Secret
                                   Manager — encrypted, access-controlled,
                                   audited, rotatable
  ✓✓ short-lived dynamic creds     Vault issues a database credential
                                   valid for 1 hour. A leak has a
                                   built-in expiry.

IF A SECRET IS COMMITTED, IT IS COMPROMISED. Permanently.
  git revert does NOT help — the blob remains in history and in every
  clone and fork. Public repos are scanned by bots within SECONDS.
  The response is always the same:
    1. ROTATE THE CREDENTIAL FIRST. Nothing else matters until it is
       invalid.
    2. Then scrub history (git-filter-repo, BFG) and force-push.
    3. Then work out how it got there and add a pre-commit scanner
       (gitleaks, trufflehog) so it cannot recur.

ROTATION should be routine, not an emergency procedure. If rotating a
credential is scary, that itself is the finding — automate it until it
is boring.

ENV VARS IN CONTAINERS: "docker inspect" shows them, they appear in
orchestrator API responses, and they land in crash reports. Mounting
secrets as files (tmpfs) is meaningfully safer than env vars.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'IAM and least privilege',
        content: `THE PRINCIPLE: every identity gets the minimum permission needed,
scoped to the minimum resources, for the minimum time.

  ✗ THE PATTERN THAT CAUSES BREACHES
    { "Effect": "Allow", "Action": "*", "Resource": "*" }
    Applied "temporarily to unblock the deploy", then never removed.

  ✓ SPECIFIC
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:PutObject"],
      "Resource": "arn:aws:s3:::app-uploads/*",
      "Condition": { "IpAddress": { "aws:SourceIp": "10.0.0.0/16" } }
    }

USE ROLES, NOT LONG-LIVED KEYS
  An EC2 instance profile or Kubernetes service account obtains
  temporary credentials automatically, rotated by the platform.
  A static access key in a config file is a permanent liability that
  ends up in a laptop backup, a screenshot, or a support ticket.

  For CI: OIDC federation lets GitHub Actions assume a cloud role with
  no stored secret at all. This is now the standard approach and removes
  the most commonly leaked credential in existence.

HUMANS: SSO + MFA, short-lived sessions, and separate accounts per
environment so a mistake in dev cannot reach prod.

AUDIT REGULARLY
  • Which identities have admin? Why?
  • Which keys have not been used in 90 days? Delete them.
  • Which permissions have never been exercised? Remove them.
  Access analysers can generate a tightened policy from actual usage.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Supply chain security',
        content: `YOUR DEPENDENCIES ARE YOUR ATTACK SURFACE. A typical Node app pulls
in hundreds of transitive packages, any of which can run code at install
or runtime.

REAL ATTACK PATTERNS
  typosquatting        "expres" instead of "express"
  dependency confusion a public package shadowing your internal name
  account takeover     a maintainer's account is compromised and a
                       malicious version published
  malicious update     a legitimate package turns hostile in a new release

DEFENCES THAT ACTUALLY WORK
  1. LOCKFILES, COMMITTED. package-lock.json pins the exact resolved
     tree. In CI use "npm ci", never "npm install" — ci installs exactly
     the lockfile and fails if it disagrees with package.json.
  2. PIN base images and actions by DIGEST, not a moving tag.
     FROM node:20-alpine@sha256:abc123...
     uses: actions/checkout@8f4b7f8... (not @v4)
  3. SCAN CONTINUOUSLY. Dependabot/Renovate for updates, npm audit,
     Trivy or Snyk for images. Scan on a schedule, not only on change —
     a vulnerability can be disclosed in code you have not touched.
  4. GENERATE AN SBOM so that when the next Log4Shell lands you can
     answer "are we affected?" in minutes rather than days.
  5. MINIMISE. Every dependency is a trust decision. A 3-line package
     with 12 transitive deps is a bad trade.
  6. LIMIT INSTALL SCRIPTS (--ignore-scripts where feasible) — a large
     share of malicious packages act at install time.

CONTAINER HARDENING
  • Multi-stage builds: ship only the artefact, not the toolchain
  • Distroless or alpine base images — less surface, fewer CVEs
  • Run as a non-root user (USER node)
  • Read-only root filesystem where possible
  • Never bake secrets into layers — remember layers are permanent`,
      },
      {
        type: 'warning',
        title: 'Rotate first, clean up second',
        content: 'When a credential leaks, the instinct is to rewrite git history and hope. Bots scan public repositories within seconds of a push, so by the time you notice, assume it has been used. Invalidate the credential immediately — history scrubbing is housekeeping, not remediation.',
      },
      {
        type: 'tip',
        title: 'The most valuable single change: OIDC for CI',
        content: 'Long-lived cloud keys stored in CI secrets are among the most commonly leaked credentials anywhere. GitHub Actions can federate via OIDC and assume a role directly, so there is no stored key to leak, and permissions are scoped per workflow. It is a contained change with a large payoff.',
      },
      {
        type: 'keypoints',
        items: [
          'A committed secret is compromised — rotate first, then scrub history, then add a scanner.',
          'Secrets managers beat env vars; short-lived dynamic credentials are better still.',
          'IAM: least privilege, scoped resources, conditions — never Action:* Resource:*.',
          'Use roles and OIDC federation instead of long-lived access keys.',
          'Commit lockfiles and use `npm ci` so builds install exactly what was reviewed.',
          'Pin base images and CI actions by digest, not by a moving tag.',
          'Minimise dependencies, scan on a schedule, and keep an SBOM for the next disclosure.',
        ],
      },
    ],
    exercises: [
      {
        id: 'devops-sec-ex1',
        title: 'Audit IAM Policies',
        description: 'Find over-permissioned policies. auditPolicies(policies) takes { name, actions, resources } and returns an array of findings in this order per policy: "<name>: wildcard action" if actions contains "*"; "<name>: wildcard resource" if resources contains "*"; "<name>: admin-equivalent" if BOTH are wildcards. Return a flat array following input order.',
        type: 'coding',
        starterCode: `function auditPolicies(policies) {
  // wildcard action -> wildcard resource -> admin-equivalent (both)
}`,
        solution: `function auditPolicies(policies) {
  const findings = [];
  for (const p of policies) {
    const wildAction = p.actions.includes('*');
    const wildResource = p.resources.includes('*');
    if (wildAction) findings.push(\`\${p.name}: wildcard action\`);
    if (wildResource) findings.push(\`\${p.name}: wildcard resource\`);
    if (wildAction && wildResource) findings.push(\`\${p.name}: admin-equivalent\`);
  }
  return findings;
}`,
        testCases: [
          {
            input: [[{ name: 'god-mode', actions: ['*'], resources: ['*'] }]],
            expected: ['god-mode: wildcard action', 'god-mode: wildcard resource', 'god-mode: admin-equivalent'],
            label: 'The policy that causes breaches',
          },
          {
            input: [[{ name: 'reader', actions: ['s3:GetObject'], resources: ['arn:aws:s3:::bucket/*'] }]],
            expected: [],
            label: 'Properly scoped — a resource path is not a wildcard resource',
          },
          {
            input: [[{ name: 'broad', actions: ['*'], resources: ['arn:aws:s3:::bucket'] }]],
            expected: ['broad: wildcard action'],
            label: 'Wildcard action only',
          },
          { input: [[]], expected: [], label: 'Nothing to audit' },
        ],
        hints: [
          'Compute both booleans once, then push in the stated order.',
          'includes("*") checks for the exact wildcard entry, not a path containing one.',
          'The combined finding is what you escalate immediately.',
        ],
      },
      {
        id: 'devops-sec-ex2',
        title: 'Check Dependency Pinning',
        description: 'Verify supply-chain hygiene. checkPinning(deps) takes { name, version } and returns an array of unpinned dependency names, in input order. A version is UNPINNED if it starts with "^" or "~", equals "latest", or equals "*". An exact version like "4.18.2" or a digest like "sha256:abc" is pinned.',
        type: 'coding',
        starterCode: `function checkPinning(deps) {
  // unpinned: starts with ^ or ~, or is "latest" or "*"
}`,
        solution: `function checkPinning(deps) {
  return deps
    .filter(d =>
      d.version.startsWith('^') ||
      d.version.startsWith('~') ||
      d.version === 'latest' ||
      d.version === '*'
    )
    .map(d => d.name);
}`,
        testCases: [
          {
            input: [[
              { name: 'express', version: '^4.18.2' },
              { name: 'lodash', version: '4.17.21' },
            ]],
            expected: ['express'],
            label: 'Caret range is unpinned',
          },
          {
            input: [[
              { name: 'node', version: 'latest' },
              { name: 'redis', version: '~7.0.1' },
              { name: 'pg', version: '8.11.0' },
            ]],
            expected: ['node', 'redis'],
            label: 'latest and tilde both flagged',
          },
          {
            input: [[{ name: 'base', version: 'sha256:abc123' }]],
            expected: [],
            label: 'A digest is the strongest pin',
          },
          { input: [[]], expected: [], label: 'No dependencies' },
        ],
        hints: [
          'filter then map keeps it to two clear steps.',
          'Check the two prefixes and the two exact strings.',
          'Digests are pinned — that is why base images should use them.',
        ],
      },
    ],
    quiz: [
      {
        question: 'An AWS key was committed to a public repo and removed 10 minutes later. What must you do?',
        options: [
          'Nothing — it was removed quickly',
          'Rotate the key immediately and assume it was used; bots scan public repos within seconds, and the blob remains in git history regardless',
          'Make the repository private',
          'Rewrite git history — that is sufficient',
        ],
        correct: 1,
        explanation: 'Automated scanners find committed credentials in seconds, and there are documented cases of keys being abused within minutes. Removing the file does not remove it from history, forks, or clones. Rotation is the only action that actually revokes access; history cleanup is housekeeping afterwards.',
      },
      {
        question: 'Why use `npm ci` instead of `npm install` in CI?',
        options: [
          'It is faster to type',
          'It installs exactly what the lockfile specifies and fails if package.json and the lockfile disagree — so CI builds precisely what was reviewed',
          'It skips security checks',
          'It automatically updates dependencies',
        ],
        correct: 1,
        explanation: '`npm install` may resolve new versions within semver ranges and can silently modify the lockfile, so CI might build different code than was reviewed. `npm ci` is deterministic and reproducible, which is exactly what a build pipeline requires.',
      },
      {
        type: 'fill_blank',
        question: 'Prefer IAM [BLANK] that supply temporary rotating credentials over long-lived access keys. GitHub Actions can use [BLANK] federation to assume a cloud role with no stored secret at all.',
        blanks: ['roles', 'OIDC'],
        explanation: 'Roles provide credentials that the platform rotates automatically, so nothing durable exists to leak. OIDC federation lets CI prove its identity to the cloud provider directly, removing the long-lived key that is among the most commonly leaked secrets anywhere.',
      },
      {
        question: 'What is dependency confusion?',
        options: [
          'Two packages exporting the same function name',
          'An attacker publishes a public package with the same name as your internal one, and the package manager resolves the public version',
          'A circular dependency between modules',
          'Mismatched TypeScript type definitions',
        ],
        correct: 1,
        explanation: 'If a build can reach both a private registry and the public one, a public package with a matching name and a higher version can win resolution — executing attacker code inside your build. Defences include scoped names, explicit registry configuration per scope, and never allowing public fallback for internal packages.',
      },
    ],
  },

  // ── 7. RELIABILITY ─────────────────────────────────────────────────────────
  {
    id: 'devops-reliability',
    title: 'Reliability — Deployments, Failure & Recovery',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Everything fails eventually: machines, networks, dependencies, and your own deploys. Reliability is not the absence of failure but the ability to absorb it without users noticing. That comes from deliberate deployment strategy, defensive patterns between services, and recovery you have actually tested.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Deployment strategies',
        content: `ROLLING — replace instances a few at a time
  + no extra infrastructure, simple, the Kubernetes default
  - two versions run simultaneously, so the database schema and API
    must be compatible with BOTH
  - rollback takes as long as the rollout did

BLUE/GREEN — two full environments, switch traffic at once
  blue (v1, live) ──┐
                    ├── load balancer ── users
  green (v2, idle) ─┘
  + instant switch, instant rollback, test green fully before cutting over
  - double the infrastructure during the switch
  - in-flight state and long-lived connections need care

CANARY — send a small percentage to the new version, then increase
  5% -> watch metrics -> 25% -> watch -> 50% -> 100%
  + real traffic, real users, tiny blast radius
  + automatic rollback if error rate or latency regresses
  - needs good metrics and traffic-splitting infrastructure
  - slower, and low-traffic services may never reach significance

FEATURE FLAGS — decouple DEPLOY from RELEASE
  Ship the code disabled, enable it for 1% of users, then more.
  + rollback is a config change taking seconds, no redeploy
  + enables trunk-based development and A/B testing
  - flags accumulate: every one is a branch in your code and an
    untested combination. Removing stale flags must be routine work.

DATABASE MIGRATIONS ARE THE HARD PART OF ALL OF THESE. During any
rolling or canary deploy, old and new code run against ONE database.
Use expand/contract: add the new column, backfill, dual-write, verify,
then drop the old one — each step compatible with both versions.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Defensive patterns between services',
        content: `TIMEOUTS — the one everyone forgets
  A call with no timeout waits forever. Threads pile up, the pool
  exhausts, and your healthy service dies because a dependency is slow.
  EVERY network call needs a timeout. A slow dependency must become a
  fast failure.

RETRIES — with exponential backoff AND jitter
  attempt 1 -> wait 100ms -> attempt 2 -> wait 200ms -> attempt 3 -> 400ms
  ⚠ Add JITTER (randomise the delay). Without it, every client retries
    in perfect lockstep and hammers the recovering service in
    synchronised waves — a thundering herd that prevents recovery.
  ⚠ Only retry IDEMPOTENT operations, or use an idempotency key.
    Retrying a payment without one charges twice.
  ⚠ Cap total attempts. Infinite retries turn a brief outage into a
    self-inflicted DDoS.

CIRCUIT BREAKER — stop calling something that is clearly broken
  CLOSED     normal; count failures
  OPEN       threshold exceeded -> fail immediately without calling.
             The struggling dependency gets room to recover, and your
             service responds fast instead of hanging.
  HALF-OPEN  after a cooldown, allow one trial request.
             success -> CLOSED, failure -> OPEN again

BULKHEAD — isolate resource pools so one dependency cannot consume
  every connection or thread and take the whole service with it.

GRACEFUL DEGRADATION — decide what to do when a dependency is down.
  Recommendations service down? Show a static list, not an error page.
  Serve stale cache rather than nothing. Partial function beats an
  outage, but it must be a deliberate design decision.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Backups and disaster recovery',
        content: `RPO  Recovery Point Objective  — how much DATA can you afford to lose?
     Hourly backups -> up to 1 hour of data loss.
RTO  Recovery Time Objective — how long may recovery TAKE?
     These two numbers drive the entire design and its cost.

⚠ A BACKUP YOU HAVE NEVER RESTORED IS NOT A BACKUP.
  The most common discovery during a real incident is that backups have
  silently failed for months, are encrypted with a lost key, or take 14
  hours to restore when the RTO is 1 hour. Schedule restore drills —
  restoring to a scratch environment monthly is cheap insurance.

THE 3-2-1 RULE: 3 copies, on 2 different media, 1 off-site.
  In cloud terms: the primary, an automated snapshot, and a copy in a
  DIFFERENT REGION AND ACCOUNT. Same-account backups do not survive a
  compromised account or a mistaken bulk delete — and ransomware
  specifically targets reachable backups.

  Backups must be immutable where possible (object lock), so nothing
  with production credentials can delete them.

CHAOS ENGINEERING — verify resilience deliberately rather than
  discovering it during an incident. Kill an instance, add latency, drop
  a dependency. Start in staging, form a hypothesis first, and always
  have a stop button. The point is not breaking things; it is finding
  out which assumptions were wrong while you are watching.

INCIDENT RESPONSE — the order that matters
  1. Mitigate. Roll back, disable the flag, fail over. Do NOT debug
     a live incident.
  2. Communicate. Status page and internal updates on a cadence, even
     when there is nothing new.
  3. Investigate once service is restored.
  4. Blameless postmortem with owned action items.`,
      },
      {
        type: 'warning',
        title: 'Retries without jitter make outages worse',
        content: 'When a service recovers, thousands of clients that failed at the same moment retry at the same moment. The synchronised wave knocks it over again, and the cycle repeats. Randomising each delay spreads the load and is a two-line change that turns a self-sustaining outage into a brief blip.',
      },
      {
        type: 'tip',
        title: 'Decouple deploy from release',
        content: 'Feature flags let you deploy code continuously while releasing to users deliberately. Rollback becomes a config toggle taking seconds instead of a redeploy taking minutes, and you can enable a feature for 1% of users to validate it under real traffic. The discipline required is deleting flags once a feature is fully rolled out.',
      },
      {
        type: 'keypoints',
        items: [
          'Rolling is simple but runs two versions at once; blue/green gives instant rollback; canary limits blast radius.',
          'Feature flags separate deploy from release, making rollback a config change.',
          'Database migrations must be compatible with both versions — use expand/contract.',
          'Every network call needs a timeout; a slow dependency must fail fast.',
          'Retries need exponential backoff AND jitter, only on idempotent operations, with a cap.',
          'Circuit breakers stop hammering a broken dependency and let it recover.',
          'A backup you have never restored is not a backup; keep copies off-account and immutable.',
        ],
      },
    ],
    exercises: [
      {
        id: 'devops-rel-ex1',
        title: 'Exponential Backoff With Jitter',
        description: 'Compute retry delays. backoffDelays(attempts, baseMs, maxMs, jitterFactor) returns an array of { min, max } delay windows for each attempt (1-indexed). The nominal delay for attempt n is baseMs × 2^(n-1), capped at maxMs. The window is nominal × (1 - jitterFactor) to nominal × (1 + jitterFactor), each rounded to the nearest integer. Return [] if attempts is 0.',
        type: 'coding',
        starterCode: `function backoffDelays(attempts, baseMs, maxMs, jitterFactor) {
  // nominal = min(baseMs * 2^(n-1), maxMs)
  // window  = nominal * (1 ± jitterFactor), rounded
}`,
        solution: `function backoffDelays(attempts, baseMs, maxMs, jitterFactor) {
  const out = [];
  for (let n = 1; n <= attempts; n++) {
    const nominal = Math.min(baseMs * Math.pow(2, n - 1), maxMs);
    out.push({
      min: Math.round(nominal * (1 - jitterFactor)),
      max: Math.round(nominal * (1 + jitterFactor)),
    });
  }
  return out;
}`,
        testCases: [
          {
            input: [3, 100, 10000, 0.5],
            expected: [{ min: 50, max: 150 }, { min: 100, max: 300 }, { min: 200, max: 600 }],
            label: 'Doubling with 50% jitter',
          },
          {
            input: [3, 100, 150, 0],
            expected: [{ min: 100, max: 100 }, { min: 150, max: 150 }, { min: 150, max: 150 }],
            label: 'Capped at maxMs, no jitter',
          },
          { input: [0, 100, 1000, 0.5], expected: [], label: 'No attempts' },
        ],
        hints: [
          'Attempt 1 uses 2^0 = 1, so the first delay is baseMs.',
          'Apply the cap BEFORE computing the jitter window.',
          'Without jitter every client retries simultaneously — that is the whole point.',
        ],
      },
      {
        id: 'devops-rel-ex2',
        title: 'Implement a Circuit Breaker',
        description: 'Model the three states. circuitBreaker(events, failureThreshold) processes "success" and "failure" events starting CLOSED with 0 consecutive failures. In CLOSED: a failure increments the counter and reaching failureThreshold moves to OPEN; a success resets the counter to 0. In OPEN, the next event moves to HALF_OPEN regardless of its type and is not otherwise processed. In HALF_OPEN: a success goes to CLOSED with the counter reset; a failure goes back to OPEN. Return { state, consecutiveFailures }.',
        type: 'coding',
        starterCode: `function circuitBreaker(events, failureThreshold) {
  let state = 'CLOSED';
  let consecutiveFailures = 0;
  // CLOSED -> OPEN at the threshold; OPEN -> HALF_OPEN on the next event;
  // HALF_OPEN -> CLOSED on success, back to OPEN on failure
}`,
        solution: `function circuitBreaker(events, failureThreshold) {
  let state = 'CLOSED';
  let consecutiveFailures = 0;

  for (const event of events) {
    if (state === 'OPEN') {
      state = 'HALF_OPEN';           // cooldown elapsed; allow a trial next
      continue;
    }
    if (state === 'HALF_OPEN') {
      if (event === 'success') {
        state = 'CLOSED';
        consecutiveFailures = 0;
      } else {
        state = 'OPEN';
      }
      continue;
    }
    // CLOSED
    if (event === 'failure') {
      consecutiveFailures++;
      if (consecutiveFailures >= failureThreshold) state = 'OPEN';
    } else {
      consecutiveFailures = 0;
    }
  }
  return { state, consecutiveFailures };
}`,
        testCases: [
          {
            input: [['failure', 'failure', 'failure'], 3],
            expected: { state: 'OPEN', consecutiveFailures: 3 },
            label: 'Threshold reached — breaker opens',
          },
          {
            input: [['failure', 'success', 'failure'], 3],
            expected: { state: 'CLOSED', consecutiveFailures: 1 },
            label: 'A success resets the counter',
          },
          {
            input: [['failure', 'failure', 'success', 'success'], 2],
            expected: { state: 'CLOSED', consecutiveFailures: 0 },
            label: 'Open, then a trial succeeds and it closes',
          },
          {
            input: [['failure', 'failure', 'success', 'failure'], 2],
            expected: { state: 'OPEN', consecutiveFailures: 2 },
            label: 'The trial fails — back to OPEN',
          },
        ],
        hints: [
          'Handle OPEN and HALF_OPEN before the CLOSED logic, and continue.',
          'The event that follows OPEN only transitions to HALF_OPEN — it is not evaluated.',
          'Only a success in CLOSED or HALF_OPEN resets the counter.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why must retry delays include jitter?',
        options: [
          'To make logs easier to read',
          'Without it, all clients that failed simultaneously retry simultaneously, hammering the recovering service in synchronised waves and preventing recovery',
          'Jitter reduces total retry count',
          'It is required by HTTP',
        ],
        correct: 1,
        explanation: 'Exponential backoff alone keeps clients in lockstep: everyone that failed at t=0 retries at t=100ms, then t=300ms, in a thundering herd. Randomising each delay spreads the load over the window and lets the dependency actually recover.',
      },
      {
        question: 'What does a circuit breaker in the OPEN state do?',
        options: [
          'Retries the failing call more aggressively',
          'Fails requests immediately without calling the dependency, so your service responds fast and the struggling dependency gets room to recover',
          'Routes traffic to a backup region',
          'Buffers requests until the dependency returns',
        ],
        correct: 1,
        explanation: 'Once a dependency is clearly broken, continuing to call it wastes your threads and keeps the dependency saturated. Failing fast frees your resources and reduces its load. After a cooldown, HALF_OPEN sends one trial request to test recovery.',
      },
      {
        type: 'fill_blank',
        question: '[BLANK] is how much data you can afford to lose; RTO is how long recovery may take. A [BLANK] deployment sends a small percentage of real traffic to the new version before increasing it.',
        blanks: ['RPO', 'canary'],
        explanation: 'RPO (Recovery Point Objective) determines backup frequency; RTO (Recovery Time Objective) determines the recovery mechanism. Canary deployments validate against real production traffic with a small blast radius, and can roll back automatically on metric regression.',
      },
      {
        question: 'Your team has nightly database backups. What is the most important thing to verify?',
        options: [
          'That they are compressed',
          'That you have actually performed a full restore recently and that it completes within your RTO',
          'That they run at exactly midnight',
          'That they are stored in the same region for speed',
        ],
        correct: 1,
        explanation: 'Untested backups fail in predictable ways: they have been silently broken for months, the encryption key is lost, or a restore takes far longer than the RTO allows. Regular restore drills are the only way to know. Same-region, same-account storage is also a risk — a compromised account or bulk delete takes the backups with it.',
      },
    ],
  },
];
