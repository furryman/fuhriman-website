import ScrollReveal from '@/components/ScrollReveal'
import styles from './About.module.css'

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <ScrollReveal>
          <h2>About Me</h2>
          <div className={styles.content}>
            <p>
              My path into DevOps wasn&apos;t a straight line. I led an install team at Best Buy,
              worked network operations at Prismview and did T4 support at Vivint, and each move
              meant learning a new part of the stack. In every one of those jobs I was close enough
              to the work to see what slow, manual processes cost: hours lost, fixes that broke the
              next week and people stuck working around the system instead of with it. I came away
              convinced that technology should make their work easier, not harder.
            </p>
            <p>
              That&apos;s what pulled me into DevOps. ACD Direct was growing fast and every
              deployment was manual, so I led the move to automated Jenkins pipelines. At
              MasterControl I did the same work at a much larger scale, running a Kubernetes
              platform on AWS with ArgoCD and Terraform. Both times the goal was to automate the
              toil so engineers could spend their time on the product.
            </p>
            <p>
              Most recently I was the only DevOps engineer at CapitalROCK, where I built the Azure
              platform for moving a monolith off legacy Windows VMs and onto Kubernetes. We used the
              Strangler Fig pattern, so the old and new systems ran side by side while we pulled
              services out one at a time. I also built Backstage templates for starting new
              services, and distributed tracing that follows a request from the UI to the database.
            </p>
            <p>
              I think good DevOps engineers are force multipliers, and most of that comes from how a
              team works: people who trust each other, talk openly and keep fixing small things.
              I&apos;m practical about new technology, AI included: I use it where it saves the team
              real time and ignore the rest.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
