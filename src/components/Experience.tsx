import ScrollReveal from '@/components/ScrollReveal'
import TiltCard from '@/components/TiltCard'
import styles from './Experience.module.css'

const experiences = [
  {
    title: 'Senior DevOps Engineer',
    company: 'CapitalROCK',
    period: 'Mar 2026 - Dec 2026',
    highlights: [
      'Led the move from a monolith on legacy Windows VMs to microservices on Kubernetes, using the Strangler Fig pattern and a YARP facade so old and new systems ran side by side',
      'Designed and built the Azure developer platform for that migration from scratch with infrastructure as code and GitOps, saving $40,000 a year by replacing legacy VMs and a managed hosting contract',
      'Automated microservice and database schema deployments with Azure DevOps and GitHub pipelines, cutting database deploys from 2 hours of manual work to 10 minutes',
      'Introduced distributed tracing that follows each call from the UI to the database through a shared .NET OpenTelemetry library, cutting MTTR from 1 hour to 10 minutes',
      'Created a Backstage developer portal that standardized documentation, repo structure and CI/CD through software templates, cutting new-service onboarding from 6+ hours to 10 minutes',
      'Built and maintained a staging environment for blue/green deployments of legacy systems, saving teams 3-4 hours of testing per release',
      'Moved the company from Git Flow to GitHub Flow, reducing long-lived branches, merge conflicts and difficult production releases',
    ],
  },
  {
    title: 'DevOps Engineer',
    company: 'MasterControl',
    period: 'Nov 2021 - Nov 2025',
    highlights: [
      'Deployed and managed 8 multi-region AWS EKS clusters running 150+ microservices, using infrastructure as code',
      'Maintained GitHub Actions CI/CD pipelines for 15+ teams, helping move releases from monthly to weekly',
      'Managed GitOps deployments with ArgoCD and Helm, shortening deployment time by 60-80%',
      'Shared weekly on-call in a six-person rotation',
      'Led a series of Terraform module refactors that cut duplicated code by more than 50%',
      'Implemented Atlantis to automate Terraform runs so changes scaled across all regions; a typical 100-change rollout dropped from 2 hours to 15 minutes',
      'Ran the Prometheus and Grafana monitoring stack, and used custom metrics to find and fix the cause of abnormally slow Terragrunt plans in Atlantis',
    ],
  },
  {
    title: 'DevOps Engineer',
    company: 'ACD Direct',
    period: 'Apr 2020 - Nov 2021',
    highlights: [
      'Moved from IT support into DevOps and led a company-wide shift from manual deployments to Jenkins CI/CD pipelines, cutting production deploy times by 70%',
      'Implemented Azure SSO, taking several hours off new-employee onboarding, and saved $1,500/month by removing unneeded user licenses',
    ],
  },
  {
    title: 'IT Support Specialist',
    company: 'ACD Direct',
    period: 'Sep 2018 - Apr 2020',
    highlights: [
      'Maintained and patched Windows servers and VMware VMs',
      'Cut software spending by $2,000/month by moving the organization to Jira and consolidating work-management tools',
      'Worked with dev teams on biweekly production rollouts',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className={styles.experience}>
      <div className="container">
        <ScrollReveal>
          <h2>Experience</h2>
        </ScrollReveal>
        <div className={styles.timeline}>
          {experiences.map((exp) => (
            <ScrollReveal key={`${exp.company}-${exp.period}`}>
              <TiltCard className={styles.item}>
                <div className={styles.header}>
                  <div>
                    <h3 className={styles.title}>{exp.title}</h3>
                    <p className={styles.company}>{exp.company}</p>
                  </div>
                  <span className={styles.period}>{exp.period}</span>
                </div>
                <ul className={styles.highlights}>
                  {exp.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
