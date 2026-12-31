import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'
import { MaybeText } from '../components/TBA'
import { faq, sections } from '../content/site'
import styles from './FAQ.module.css'

/** native <details> accordion: keyboard and screen-reader friendly with no script. */
export function FAQ() {
  const { id, title } = sections.faq
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className={`container ${styles.layout}`}>
        <SectionHeader id={id} title={title} />
        <div className={styles.list}>
          {faq.map((item, i) => (
            <Reveal key={item.question} index={i}>
              <details className={styles.item}>
                <summary className={styles.summary}>
                  <span className={styles.question}>{item.question}</span>
                  <span className={styles.icon} aria-hidden="true" />
                </summary>
                <div className={styles.answer}>
                  <MaybeText value={item.answer} />
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
