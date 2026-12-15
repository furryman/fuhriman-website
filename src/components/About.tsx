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
              My path into DevOps wasn&apos;t a straight line. I started in hands-on roles: leading
              an install team at Best Buy, working network operations at Prismview and doing T4
              support at Vivint. None of those jobs had DevOps in the title, but they taught me how
              systems behave once real people depend on them, and how to stay calm and methodical
              when something breaks. That became my foundation.
            </p>
            <p>
              I found DevOps through a problem. I joined ACD Direct in IT support while the company
              was growing fast, and every deployment was still done by hand. Releases were slow and
              easy to get wrong, and the longer I watched, the more I wanted to fix it. I started
              automating the process, and that work turned into my first DevOps role.
            </p>
            <p>
              MasterControl is where I sharpened those skills. I went from fixing one company&apos;s
              deployments to working on a platform team running Kubernetes across multiple regions
              for a large engineering org. I learned what changes at scale: keeping Terraform
              maintainable as it grows, letting GitOps keep a fleet of clusters in line, and
              supporting many teams that all want to ship every week.
            </p>
            <p>
              CapitalROCK was the test. I built their Azure platform from the ground up and led the
              move from a monolith to microservices, pulling services out one at a time while the
              old system kept running. I also gave developers templates for starting new services
              and tracing that follows a request from the UI to the database. It was the project
              where everything I&apos;d learned came together.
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
