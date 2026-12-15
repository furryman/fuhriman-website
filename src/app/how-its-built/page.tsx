import Link from 'next/link'
import ArchitectureDiagram from '@/components/ArchitectureDiagram'
import CollapsibleCode from '@/components/CollapsibleCode'
import MagneticButton from '@/components/MagneticButton'
import ScrollReveal from '@/components/ScrollReveal'
import TiltCard from '@/components/TiltCard'
import styles from './page.module.css'

export const metadata = {
  title: 'How I Built This | Fuhriman',
  description:
    'How this portfolio runs: k3s on an AWS Graviton (ARM) instance, Gateway API through Envoy Gateway, ArgoCD GitOps, Terraform, Packer-built AMIs and SSM-only admin access.',
}

const techStack = [
  { name: 'Next.js', category: 'Frontend', description: 'React framework for the website' },
  {
    name: 'Docker',
    category: 'Container',
    description: 'Multi-stage build → distroless runtime, multi-arch (amd64 + arm64)',
  },
  { name: 'k3s', category: 'Orchestration', description: 'Lightweight Kubernetes on a single EC2' },
  {
    name: 'Envoy Gateway',
    category: 'Networking',
    description: 'Gateway API implementation handling TLS termination and routing',
  },
  {
    name: 'cert-manager',
    category: 'TLS',
    description: "Let's Encrypt via gatewayHTTPRoute solver",
  },
  {
    name: 'ExternalDNS',
    category: 'DNS',
    description: 'Writes Route53 records from Gateway/HTTPRoute annotations',
  },
  { name: 'ArgoCD', category: 'GitOps', description: 'App-of-Apps continuous deployment from Git' },
  {
    name: 'Terraform',
    category: 'IaC',
    description: 'AWS infrastructure with S3 state + native locking',
  },
  {
    name: 'Packer',
    category: 'Immutable Infra',
    description: 'Pre-bakes k3s + helm into a versioned AMI; ~60s cold-start',
  },
  {
    name: 'GitHub Actions',
    category: 'CI/CD',
    description: 'OIDC-authenticated builds; native multi-arch image + AMI pipelines',
  },
  {
    name: 'AWS SSM',
    category: 'Admin Access',
    description: 'Session Manager: no SSH, no inbound 22/6443',
  },
  {
    name: 'AWS Graviton',
    category: 'Compute',
    description: 't4g.medium (ARM), about 20% cheaper than the equivalent x86',
  },
  {
    name: 'AWS DLM',
    category: 'Backups',
    description: 'Native EBS snapshot lifecycle: monthly, keeps the last 3',
  },
  {
    name: 'Route53',
    category: 'DNS',
    description: 'Public zone; Squarespace delegates via NS records',
  },
]

export default function HowItsBuilt() {
  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.backLink}>
          ← Back to Portfolio
        </Link>
      </nav>

      <header className={styles.header}>
        <ScrollReveal>
          <h1 className={`gradient-text ${styles.pageTitle}`}>How I Built This</h1>
        </ScrollReveal>
        <ScrollReveal>
          <p className={styles.subtitle}>
            The infrastructure and CI/CD pipeline that run this site, and why I set them up this way
          </p>
        </ScrollReveal>
      </header>

      <section className={styles.section}>
        <ScrollReveal>
          <h2>Architecture Overview</h2>
        </ScrollReveal>
        <ScrollReveal>
          <ArchitectureDiagram />
          <p className={styles.architectureNote}>
            k3s runs on a single t4g.medium EC2 instance (ARM Graviton, 4GB RAM, ~$24/mo) instead of
            managed EKS. Add an Elastic IP, a Route53 zone, the S3 state backend, monthly EBS
            snapshots and AMI storage, and the total comes to <strong>~$31/mo</strong>. That&apos;s
            under the $40/mo budget alert and about 60% cheaper than EKS at this scale.
          </p>
        </ScrollReveal>
      </section>

      <section className={styles.section}>
        <ScrollReveal>
          <h2>Technology Stack</h2>
        </ScrollReveal>
        <ScrollReveal stagger>
          <div className={styles.techGrid}>
            {techStack.map((tech) => (
              <TiltCard key={tech.name} className={styles.techCard}>
                <span className={styles.techCategory}>{tech.category}</span>
                <h3>{tech.name}</h3>
                <p>{tech.description}</p>
              </TiltCard>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className={styles.section}>
        <ScrollReveal>
          <h2>Infrastructure as Code</h2>
        </ScrollReveal>
        <ScrollReveal>
          <p className={styles.sectionIntro}>
            All of the AWS infrastructure is in Terraform, split into reusable modules:
          </p>
          <div className={styles.codeBlock}>
            <div className={styles.codeHeader}>terraform/</div>
            <pre>{`terraform/
├── tf-modules/
│   ├── aws-vpc/                # VPC, public subnet, IGW, route table
│   ├── aws-k3s/                # EC2 t4g.medium, EIP, SG, IAM role w/ SSM,
│   │                           #   user_data.sh runtime bootstrap
│   └── aws-dns/                # Route53 public hosted zone for fuhriman.org
├── packer/
│   ├── k3s-portfolio.pkr.hcl   # AL2023 arm64 + k3s + helm + ssm-agent
│   └── scripts/                # Provisioner scripts
├── .github/workflows/
│   └── build-ami.yml           # OIDC-auth Packer builds + 3-AMI retention
├── docs/plans/                 # Architecture design + manual-steps docs
├── main.tf                     # Module composition + IAM policies
├── backend.tf                  # S3 + native use_lockfile (no DynamoDB)
├── budget.tf                   # $40/mo AWS budget alert
├── dlm.tf                      # Monthly EBS snapshots × 3 retention
├── oidc.tf                     # GitHub Actions OIDC trust + Packer IAM role
├── providers.tf                # AWS provider ~> 6.31 with default_tags
└── variables.tf                # Configuration with validation blocks`}</pre>
          </div>
        </ScrollReveal>
        <ScrollReveal stagger>
          <div className={styles.highlights}>
            <div className={styles.highlight}>
              <h4>VPC Module</h4>
              <p>
                A VPC (10.0.0.0/16) with one public subnet in one AZ. Everything runs in that
                subnet, so there&apos;s no NAT Gateway to pay for.
              </p>
            </div>
            <div className={styles.highlight}>
              <h4>k3s Module</h4>
              <p>
                Single t4g.medium (4GB ARM Graviton) launched from a{' '}
                <strong>Packer-baked AMI</strong> with k3s, helm, and the SSM Agent pre-installed.
                The runtime <code>user_data.sh</code> is just ~55 lines: fetch the public IP from
                IMDSv2, wire k3s&apos;s <code>--tls-san</code>, install ArgoCD, hand off to
                App-of-Apps. Cold-start to <code>argocd-server</code> Running: ~60 seconds.
              </p>
            </div>
            <div className={styles.highlight}>
              <h4>DNS Module</h4>
              <p>
                A single Route53 public hosted zone for fuhriman.org. Squarespace is only the
                registrar, and its NS records delegate to Route53. ExternalDNS runs in the cluster
                and creates records from HTTPRoute hostnames.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className={styles.section}>
        <ScrollReveal>
          <h2>Zero-Trust Admin Access</h2>
        </ScrollReveal>
        <ScrollReveal>
          <p className={styles.sectionIntro}>
            Nothing on the instance accepts SSH or Kubernetes API traffic from the internet. All
            admin access goes through AWS Systems Manager Session Manager.
          </p>
        </ScrollReveal>
        <ScrollReveal stagger>
          <div className={styles.highlights}>
            <div className={styles.highlight}>
              <h4>Security Group</h4>
              <p>
                Inbound: <strong>only 80 and 443</strong>. No 22 (SSH), no 6443 (k8s API), no
                NodePort 30443. The EC2 instance has no <code>aws_key_pair</code> resource at all.
              </p>
            </div>
            <div className={styles.highlight}>
              <h4>Interactive Shell</h4>
              <p>
                <code>aws ssm start-session --target $INSTANCE_ID</code>. Sessions are authenticated
                with IAM and logged in CloudTrail. The EC2 instance role has{' '}
                <code>AmazonSSMManagedInstanceCore</code> attached.
              </p>
            </div>
            <div className={styles.highlight}>
              <h4>kubectl via SSM Tunnel</h4>
              <p>
                <code>start-session --document-name AWS-StartPortForwardingSession</code> forwards{' '}
                <code>localhost:6443</code> over SSM to the in-cluster API server. Local kubectl
                then runs against a kubeconfig that points at localhost, so the Kubernetes API never
                needs a public port.
              </p>
            </div>
            <div className={styles.highlight}>
              <h4>IMDSv2 Enforced</h4>
              <p>
                Instance metadata requires <code>http_tokens=required</code> with
                <code>http_put_response_hop_limit=2</code>. Requiring tokens blocks SSRF-style
                attacks from reaching IMDS through a compromised pod.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className={styles.section}>
        <ScrollReveal>
          <h2>Routing with Gateway API</h2>
        </ScrollReveal>
        <ScrollReveal>
          <p className={styles.sectionIntro}>
            The cluster has no <code>Ingress</code> resources. Envoy Gateway implements the
            Kubernetes <strong>Gateway API</strong> (GA since 1.29) and handles all routing.
            ExternalDNS reads HTTPRoute resources and publishes Route53 records automatically;
            cert-manager issues Let&apos;s Encrypt certs via the <code>gatewayHTTPRoute</code>{' '}
            HTTP-01 solver.
          </p>
        </ScrollReveal>
        <ScrollReveal stagger>
          <div className={styles.highlights}>
            <div className={styles.highlight}>
              <h4>GatewayClass + Gateway</h4>
              <p>
                Single <code>GatewayClass</code> named <code>envoy</code>, controlled by Envoy
                Gateway. One shared <code>Gateway</code> named <code>public</code> in{' '}
                <code>envoy-gateway-system</code> with HTTP :80 and HTTPS :443 listeners that
                terminate TLS using a multi-SAN cert.
              </p>
            </div>
            <div className={styles.highlight}>
              <h4>HTTPRoute per Service</h4>
              <p>
                The website chart declares <code>fuhriman.org</code> + <code>www.fuhriman.org</code>{' '}
                as HTTPRoute hostnames attaching to the public Gateway. The ArgoCD chart adds{' '}
                <code>argocd.fuhriman.org</code> the same way. ExternalDNS picks both up.
              </p>
            </div>
            <div className={styles.highlight}>
              <h4>Multi-SAN Let&apos;s Encrypt Cert</h4>
              <p>
                One <code>Certificate</code> resource covers all three hostnames. cert-manager
                issues via HTTP-01, creating a temporary HTTPRoute through the public Gateway for
                the ACME challenge. Auto-renews 30 days before expiry. <code>R13</code>{' '}
                intermediate.
              </p>
            </div>
            <div className={styles.highlight}>
              <h4>klipper-lb + EIP Override</h4>
              <p>
                k3s ships <code>klipper-lb</code> as its default Service LoadBalancer, which
                advertises the node&apos;s <em>private</em> IP, and ExternalDNS would publish that
                to Route53. One annotation on the Gateway fixes it:{' '}
                <code>external-dns.alpha.kubernetes.io/target: 52.37.95.130</code> (the Elastic IP).
                That saves installing a separate LoadBalancer controller.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className={styles.section}>
        <ScrollReveal>
          <h2>GitOps with ArgoCD</h2>
        </ScrollReveal>
        <ScrollReveal>
          <p className={styles.sectionIntro}>
            ArgoCD implements the GitOps pattern where Git is the single source of truth for the
            desired cluster state.
          </p>
        </ScrollReveal>
        <ScrollReveal stagger>
          <div className={styles.gitopsFlow}>
            <div className={styles.flowStep}>
              <div className={styles.stepNumber}>1</div>
              <div className={styles.stepContent}>
                <h4>App of Apps Pattern</h4>
                <p>
                  A parent Application bootstrapped by <code>user_data.sh</code> manages four child
                  Applications: cert-manager, envoy-gateway, external-dns, fuhriman-website.
                </p>
              </div>
            </div>
            <div className={styles.flowStep}>
              <div className={styles.stepNumber}>2</div>
              <div className={styles.stepContent}>
                <h4>Sync Waves</h4>
                <p>
                  cert-manager (-2) installs first (it owns the cert CRDs). envoy-gateway (-1)
                  follows. external-dns + fuhriman-website (0) deploy together.
                </p>
              </div>
            </div>
            <div className={styles.flowStep}>
              <div className={styles.stepNumber}>3</div>
              <div className={styles.stepContent}>
                <h4>Auto-Sync &amp; Self-Heal</h4>
                <p>
                  ArgoCD automatically applies Git changes and reverts any manual cluster
                  modifications back to the declared state.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className={styles.section}>
        <ScrollReveal>
          <h2>CI/CD Pipeline</h2>
        </ScrollReveal>
        <ScrollReveal>
          <p className={styles.sectionIntro}>
            Every push to <code>main</code> runs this pipeline:
          </p>
        </ScrollReveal>
        <ScrollReveal stagger>
          <div className={styles.pipeline}>
            <div className={styles.pipelineStep}>
              <div className={styles.pipelineIcon}>1</div>
              <h4>Quality Gates</h4>
              <p>
                Six jobs run in parallel: Biome 2 (lint + format), TypeScript, Vitest with a 95%
                coverage gate, Next.js build, Playwright smoke, and Lighthouse CI. All must pass.
              </p>
            </div>
            <div className={styles.pipelineArrow}>→</div>
            <div className={styles.pipelineStep}>
              <div className={styles.pipelineIcon}>2</div>
              <h4>Build &amp; Push (Multi-Arch)</h4>
              <p>
                amd64 and arm64 build in parallel, each on a native runner with no QEMU emulation. A
                final job merges them into one <strong>multi-arch image</strong> → distroless
                runtime. Pushed to Docker Hub with a timestamp tag (<code>ga-YYYY.MM.DD-HHMM</code>)
                and <code>latest</code>.
              </p>
            </div>
            <div className={styles.pipelineArrow}>→</div>
            <div className={styles.pipelineStep}>
              <div className={styles.pipelineIcon}>3</div>
              <h4>Scan</h4>
              <p>
                Trivy v0.69.3 (SHA-pinned) scans the pushed image for CRITICAL and HIGH CVEs with
                ignore-unfixed enabled. The pipeline fails if any fixable vulnerabilities surface.
              </p>
            </div>
            <div className={styles.pipelineArrow}>→</div>
            <div className={styles.pipelineStep}>
              <div className={styles.pipelineIcon}>4</div>
              <h4>Update</h4>
              <p>
                <code>yq</code> updates <code>fuhriman-chart/values.yaml</code> in eks-helm-charts
                with the new image tag; ArgoCD detects the commit and syncs the change to the k3s
                cluster.
              </p>
            </div>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <CollapsibleCode
            header=".github/workflows/build-deploy.yaml"
            collapsedHeight="20em"
            code={`name: Build and Deploy
on:
  push:
    branches: [main]

permissions:
  contents: read           # Least-privilege security

jobs:
  # Six parallel quality gates — all must pass before docker runs
  lint:        # biome check (lint + format)
  typecheck:   # tsc --noEmit
  test:        # vitest run --coverage  (95/95/95/95 gate)
  build:       # next build --output standalone
  e2e:         # playwright against built standalone
  lighthouse:  # perf >= 90, a11y >= 0.95, BP >= 95, SEO >= 95

  docker:                                         # one job per arch, in parallel
    needs: [lint, typecheck, test, build, e2e, lighthouse]
    strategy:
      matrix:
        include:
          - { arch: amd64, runner: ubuntu-24.04 }
          - { arch: arm64, runner: ubuntu-24.04-arm } # native Graviton-class runner
    runs-on: ${'${{ matrix.runner }}'}
    steps:
      - uses: actions/checkout@de0fac2e...           # SHA-pinned
      - uses: docker/login-action@650006c6...
      - uses: docker/setup-buildx-action@d7f5e7f5...
      - uses: docker/build-push-action@f9f3042f...
        with:
          platforms: linux/${'${{ matrix.arch }}'}       # native build, no QEMU
          outputs: type=image,push-by-digest=true,push=true
          cache-from: type=gha,scope=docker-${'${{ matrix.arch }}'}

      # Trivy v0.69.3 (binary pinned; addresses GHSA-69fq-xp46-6x23)
      - uses: aquasecurity/trivy-action@a9c7b0f0...  # scans this arch's digest
        with:
          severity: CRITICAL,HIGH
          ignore-unfixed: true
          exit-code: 1

  manifest:
    needs: docker
    steps:
      - run: echo "tag=ga-$(date +'%Y.%m.%d-%H%M')" >> $GITHUB_OUTPUT
      - run: |                                       # one tag, both arches
          docker buildx imagetools create \
            -t furryman/fuhriman-website:$TAG -t furryman/fuhriman-website:latest \
            furryman/fuhriman-website@$AMD64_DIGEST furryman/fuhriman-website@$ARM64_DIGEST

  deploy:
    needs: manifest
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@11bd7190...
        with:
          repository: furryman/eks-helm-charts
          token: ${'${{ secrets.GH_PAT }}'}              # repo scope — fires downstream workflows
      - run: yq -i '.image.tag = "..."' fuhriman-chart/values.yaml
      - run: git commit -am "Bump image" && git push   # ArgoCD picks this up`}
          />
        </ScrollReveal>
      </section>

      <section className={styles.section}>
        <ScrollReveal>
          <h2>Immutable Infrastructure with Packer</h2>
        </ScrollReveal>
        <ScrollReveal>
          <p className={styles.sectionIntro}>
            The EC2 instance launches from a custom AMI built by Packer. k3s, helm, the SSM Agent,
            and Helm repo caches are pre-baked. <code>user_data.sh</code> only does what depends on
            the running instance&apos;s identity.
          </p>
        </ScrollReveal>
        <ScrollReveal stagger>
          <div className={styles.highlights}>
            <div className={styles.highlight}>
              <h4>~60-Second Cold-Start</h4>
              <p>
                k3s, helm, ssm-agent, and the helm repo cache are pre-baked into the AMI. First boot
                is purely runtime-specific: fetch the IMDSv2 public IP for k3s&apos;s{' '}
                <code>--tls-san</code>, install ArgoCD, hand off to App-of-Apps. Instance launch to
                argocd-server Running: <strong>~60 seconds</strong>. Full convergence with all certs
                issued: <strong>~3 minutes</strong>.
              </p>
            </div>
            <div className={styles.highlight}>
              <h4>OIDC, Not Long-Lived Keys</h4>
              <p>
                The build-ami.yml workflow assumes an IAM role via GitHub OIDC.{' '}
                <code>github-actions-packer</code> has a trust policy scoped to{' '}
                <code>repo:furryman/terraform:*</code>. No AWS access keys live in GitHub Secrets.
              </p>
            </div>
            <div className={styles.highlight}>
              <h4>3-AMI Retention</h4>
              <p>
                The workflow&apos;s last step lists Packer-tagged AMIs and deregisters everything
                beyond the 3 most recent (snapshot cleanup included). Storage stays bounded at
                ~$0.30/mo for AMI snapshots, dedup&apos;d against existing DLM snapshots.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className={styles.section}>
        <ScrollReveal>
          <h2>Backups &amp; Observability Tradeoffs</h2>
        </ScrollReveal>
        <ScrollReveal>
          <p className={styles.sectionIntro}>
            A single-node portfolio cluster doesn&apos;t need everything a production fleet does, so
            I made two calls: keep backups cheap and visible, and skip observability nobody would
            act on.
          </p>
        </ScrollReveal>
        <ScrollReveal stagger>
          <div className={styles.highlights}>
            <div className={styles.highlight}>
              <h4>AWS DLM: Monthly EBS Snapshots, Keep 3</h4>
              <p>
                <code>aws_dlm_lifecycle_policy</code> (Data Lifecycle Manager, built into AWS)
                snapshots the root EBS volume on the 1st of each month at 04:00 UTC and keeps the 3
                most recent. It costs pennies a month, and recovery means launching a new instance
                from a snapshot, which takes a few minutes. I chose DLM over AWS Backup because it
                has no per-resource pricing, and over Velero/restic because it adds nothing to the
                cluster.
              </p>
            </div>
            <div className={styles.highlight}>
              <h4>$40/mo Budget Alert</h4>
              <p>
                An AWS Budget watches actual spend against the cost model (~$31/mo target, $40/mo
                alert). If something drives the cost up, like an orphaned EIP, runaway snapshots or
                a changed instance type, I get an email before the bill arrives.
              </p>
            </div>
            <div className={styles.highlight}>
              <h4>No Prometheus (by choice)</h4>
              <p>
                A Prometheus and Grafana stack would add about 512 MiB of memory pressure on a 4 GB
                node, and nobody would act on its alerts for a portfolio site. The chart values turn
                off Prometheus metrics in envoy-gateway and external-dns. When something breaks,{' '}
                <code>kubectl logs</code> and CloudWatch Container Insights for instance-level
                signals are enough.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className={styles.section}>
        <ScrollReveal>
          <h2>Kubernetes Resources</h2>
        </ScrollReveal>
        <ScrollReveal>
          <p className={styles.sectionIntro}>
            The website runs as a Deployment, a Service and an HTTPRoute:
          </p>
        </ScrollReveal>
        <ScrollReveal stagger>
          <div className={styles.k8sResources}>
            <div className={styles.k8sResource}>
              <h4>Deployment</h4>
              <ul>
                <li>1 replica (sufficient for single-node cluster)</li>
                <li>Resource limits: 100m CPU, 128Mi memory</li>
                <li>Liveness and readiness probes on port 3000</li>
                <li>Rolling update strategy with health checks</li>
                <li>Multi-arch image, so it runs on the Graviton instance</li>
              </ul>
            </div>
            <div className={styles.k8sResource}>
              <h4>Service</h4>
              <ul>
                <li>ClusterIP type for internal access</li>
                <li>Port 80 → target port 3000</li>
                <li>Label selector for pod discovery</li>
              </ul>
            </div>
            <div className={styles.k8sResource}>
              <h4>HTTPRoute (Gateway API)</h4>
              <ul>
                <li>
                  Attaches to the shared <code>public</code> Gateway via <code>parentRefs</code>
                </li>
                <li>Hostnames: fuhriman.org, www.fuhriman.org</li>
                <li>TLS terminates at the Gateway (not the Service)</li>
                <li>
                  Path prefix <code>/</code> → backend Service port 80
                </li>
                <li>ExternalDNS reads the hostnames and writes Route53 A records</li>
              </ul>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className={styles.section}>
        <ScrollReveal>
          <h2>Repository Structure</h2>
        </ScrollReveal>
        <ScrollReveal>
          <p className={styles.sectionIntro}>
            The project is split across 4 repositories, one per layer:
          </p>
        </ScrollReveal>
        <ScrollReveal stagger>
          <div className={styles.repos}>
            <TiltCard className={styles.repoCard}>
              <a
                href="https://github.com/furryman/terraform"
                target="_blank"
                rel="noopener noreferrer"
              >
                <h4>furryman/terraform</h4>
                <p>
                  AWS infrastructure: VPC, EC2 t4g.medium (ARM Graviton) launched from a
                  Packer-built AMI, Route53 zone, S3 state with native locking, SSM-only admin, and
                  OIDC trust for GitHub Actions Packer builds.
                </p>
                <span className={styles.repoTag}>Terraform</span>
              </a>
            </TiltCard>
            <TiltCard className={styles.repoCard}>
              <a
                href="https://github.com/furryman/eks-helm-charts"
                target="_blank"
                rel="noopener noreferrer"
              >
                <h4>furryman/eks-helm-charts</h4>
                <p>
                  Helm charts for cert-manager, Envoy Gateway (Gateway API), ExternalDNS, and the
                  fuhriman-website deployment. The name is left over from an earlier EKS setup; the
                  charts now target k3s.
                </p>
                <span className={styles.repoTag}>Helm</span>
              </a>
            </TiltCard>
            <TiltCard className={styles.repoCard}>
              <a
                href="https://github.com/furryman/argocd-app-of-apps"
                target="_blank"
                rel="noopener noreferrer"
              >
                <h4>furryman/argocd-app-of-apps</h4>
                <p>
                  Parent ArgoCD Application managing four child Applications with sync waves and
                  auto-sync enabled.
                </p>
                <span className={styles.repoTag}>ArgoCD</span>
              </a>
            </TiltCard>
            <TiltCard className={styles.repoCard}>
              <a
                href="https://github.com/furryman/fuhriman-website"
                target="_blank"
                rel="noopener noreferrer"
              >
                <h4>furryman/fuhriman-website</h4>
                <p>
                  Next.js 16 + React 19 source. Multi-stage Dockerfile → distroless multi-arch image
                  (amd64 + arm64) and a 6-job parallel GitHub Actions CI/CD pipeline.
                </p>
                <span className={styles.repoTag}>Next.js</span>
              </a>
            </TiltCard>
          </div>
        </ScrollReveal>
      </section>

      <section className={styles.section}>
        <ScrollReveal>
          <h2>DevOps Principles</h2>
        </ScrollReveal>
        <ScrollReveal stagger>
          <div className={styles.principles}>
            <div className={styles.principle}>
              <h4>Infrastructure as Code</h4>
              <p>
                All infrastructure is version-controlled in Terraform, so deployments are
                reproducible and every change gets reviewed. Variables have <code>validation</code>{' '}
                blocks; providers are pinned with <code>~&gt;</code> constraints.
              </p>
            </div>
            <div className={styles.principle}>
              <h4>GitOps</h4>
              <p>
                Git is the single source of truth. Every change is a commit, which gives an audit
                trail and an easy rollback. ArgoCD&apos;s self-heal reverts manual edits to the
                cluster.
              </p>
            </div>
            <div className={styles.principle}>
              <h4>Immutable Infrastructure</h4>
              <p>
                Both container images and the host AMI are immutable artifacts with versioned tags.
                Packer rebuilds the AMI; <code>user_data_replace_on_change=true</code> means a new
                bootstrap script always lands on a fresh instance.
              </p>
            </div>
            <div className={styles.principle}>
              <h4>Declarative Configuration</h4>
              <p>
                Desired state is declared in YAML (HTTPRoutes, Applications, Certificates,
                Gateways). Kubernetes and ArgoCD continuously reconcile actual state to match.
              </p>
            </div>
            <div className={styles.principle}>
              <h4>Cost Optimization</h4>
              <p>
                k3s on a single t4g.medium (ARM Graviton) keeps the bill at ~$31/mo vs ~$80+ for
                managed EKS at equivalent scale. ARM saves ~20% over x86 at the same memory tier
                with no performance difference I can see for this workload.
              </p>
            </div>
            <div className={styles.principle}>
              <h4>Least Privilege &amp; Zero Trust</h4>
              <p>
                SSM-only admin (no SSH, no public k8s API). IMDSv2 enforced. GitHub Actions OIDC
                instead of long-lived keys. IAM policies scoped narrowly (ExternalDNS to one zone,
                Packer to specific EC2 actions).
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <footer className={styles.footer}>
        <MagneticButton href="/" className="btn">
          ← Back to Portfolio
        </MagneticButton>
        <p>This page is part of the portfolio at fuhriman.org</p>
      </footer>
    </main>
  )
}
