import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'
import { MaybeText } from '../components/TBA'
import { eligibility, sections, submission } from '../content/site'
import styles from './Eligibility.module.css'

export function Eligibility() {
  const { id, title } = sections.eligibility
  return (
    <section id={id} className="section band" aria-labelledby={`${id}-title`}>
      <div className="container">
        <SectionHeader id={id} title={title} />
        <div className={styles.columns}>
          {[eligibility, submission].map(({ heading, facts }, i) => (
            <Reveal key={heading} index={i}>
              <h3 className={styles.heading}>{heading}</h3>
              <dl>
                {facts.map((f) => (
                  <div key={f.label} className={styles.item}>
                    <dt>{f.label}</dt>
                    <dd>
                      <MaybeText value={f.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
