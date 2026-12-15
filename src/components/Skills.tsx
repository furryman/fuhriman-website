import type { ReactNode } from 'react'
import {
  AWSIcon,
  CloudIcon,
  CodeIcon,
  DatabaseIcon,
  GitBranchIcon,
  GitHubActionsIcon,
  KubernetesIcon,
  PrometheusIcon,
  TerraformIcon,
} from '@/components/Icons'
import ScrollReveal from '@/components/ScrollReveal'
import TiltCard from '@/components/TiltCard'
import styles from './Skills.module.css'

const skillCategories: { title: string; icon: ReactNode; skills: string[] }[] = [
  {
    title: 'AWS',
    icon: <AWSIcon size={28} />,
    skills: ['EKS', 'EC2', 'RDS', 'IAM', 'DynamoDB'],
  },
  {
    title: 'Azure',
    icon: <CloudIcon size={28} />,
    skills: ['AKS', 'Application Gateway', 'ACR', 'SQL Managed Instance', 'Cosmos DB', 'Entra ID'],
  },
  {
    title: 'Containers & Orchestration',
    icon: <KubernetesIcon size={28} />,
    skills: ['Kubernetes', 'Docker', 'Helm', 'Istio'],
  },
  {
    title: 'GitOps & Platform',
    icon: <GitBranchIcon size={28} />,
    skills: ['ArgoCD', 'FluxCD', 'Backstage'],
  },
  {
    title: 'CI/CD',
    icon: <GitHubActionsIcon size={28} />,
    skills: ['GitHub Actions', 'Azure DevOps', 'Jenkins'],
  },
  {
    title: 'Infrastructure as Code',
    icon: <TerraformIcon size={28} />,
    skills: ['Terraform', 'Terragrunt', 'Terramate', 'Atlantis'],
  },
  {
    title: 'Observability',
    icon: <PrometheusIcon size={28} />,
    skills: ['Prometheus', 'Grafana', 'OpenTelemetry', 'Datadog'],
  },
  {
    title: 'Languages & Scripting',
    icon: <CodeIcon size={28} />,
    skills: ['Python', 'Bash', 'PowerShell', 'Go', 'TypeScript'],
  },
  {
    title: 'Systems & Databases',
    icon: <DatabaseIcon size={28} />,
    skills: ['Linux', 'Windows Server', 'PostgreSQL', 'MSSQL'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className={styles.skills}>
      <div className="container">
        <ScrollReveal>
          <h2>Skills & Technologies</h2>
        </ScrollReveal>
        <ScrollReveal stagger>
          <div className={styles.grid}>
            {skillCategories.map((category) => (
              <TiltCard key={category.title} className={styles.card}>
                <div className={styles.cardHeader}>
                  <span className={styles.cardIcon}>{category.icon}</span>
                  <h3 className={styles.cardTitle}>{category.title}</h3>
                </div>
                <div className={styles.tags}>
                  {category.skills.map((skill) => (
                    <span key={skill} className={styles.tag}>
                      {skill}
                    </span>
                  ))}
                </div>
              </TiltCard>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
