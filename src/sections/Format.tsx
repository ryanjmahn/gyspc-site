import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'
import { MaybeText } from '../components/TBA'
import { format, sections } from '../content/site'
import styles from './Format.module.css'

/** Two stages, one leading to the other. */
export function Format() {
  const { id, title } = sections.format
  return (
    <section id={id} className="section band" aria-labelledby={`${id}-title`}>
      <div className="container">
        <SectionHeader id={id} title={title} />
        <ol className={styles.stages}>
          {format.stages.map((stage, i) => (
            <Reveal as="li" key={stage.id} index={i} className={styles.stage}>
              <p className={styles.stageNo}>{stage.stage}</p>
              <h3 className={styles.name}>{stage.name}</h3>
              <dl className={styles.facts}>
                {stage.facts.map((f) => (
                  <div key={f.label} className={styles.fact}>
                    <dt>{f.label}</dt>
                    <dd>
                      <MaybeText value={f.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
