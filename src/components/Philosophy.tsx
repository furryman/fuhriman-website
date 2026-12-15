import ScrollReveal from '@/components/ScrollReveal'
import styles from './Philosophy.module.css'

const philosophies = [
  {
    title: 'Culture Over Tools',
    description:
      'Tools matter less than the people using them. Teams that trust each other and talk openly do better work, whatever their stack.',
  },
  {
    title: 'Automate Everything',
    description:
      'Automating repetitive work cuts down on human error and gives people time for the work customers actually notice. People enjoy the job more, too.',
  },
  {
    title: 'Practical AI',
    description:
      'I use AI to help people get more done, and I still want a person making the decisions.',
  },
]

export default function Philosophy() {
  return (
    <section id="philosophy" className={styles.philosophy}>
      <div className="container">
        <ScrollReveal>
          <h2>Philosophy</h2>
        </ScrollReveal>
        <ScrollReveal stagger>
          <div className={styles.grid}>
            {philosophies.map((item, index) => (
              <div key={item.title} className={styles.card}>
                <span className={styles.cardNumber}>0{index + 1}</span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDescription}>{item.description}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
