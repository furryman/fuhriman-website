import MagneticButton from '@/components/MagneticButton'
import styles from './Resume.module.css'
import ScrollReveal from './ScrollReveal'

export default function Resume() {
  return (
    <section className={styles.resume}>
      <ScrollReveal>
        <div className="container">
          <div className={styles.card}>
            <h3 className={styles.heading}>Want the full picture?</h3>
            <p className={styles.description}>
              The PDF has my full work history, skills and the numbers behind them.
            </p>
            <MagneticButton
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.button}
            >
              Download Resume
            </MagneticButton>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
