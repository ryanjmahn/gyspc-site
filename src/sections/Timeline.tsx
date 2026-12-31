import { useSyncExternalStore } from 'react'
import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'
import { isTBA, sections, timeline, withStatus } from '../content/site'
import { TBA } from '../components/TBA'
import styles from './Timeline.module.css'

const noSubscribe = () => () => {}

/** Dates in order. Past ones are greyed; the current one is marked "Now" or "Next". */
export function Timeline() {
  const { id, title } = sections.timeline
  // Hydrate with the build day (matches the prerendered HTML), then use the visitor's today.
  const today = useSyncExternalStore(
    noSubscribe,
    () => new Date().toISOString().slice(0, 10),
    () => __BUILD_DATE__,
  )

  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container">
        <SectionHeader id={id} title={title} />
        <ol className={styles.list}>
          {withStatus(timeline, new Date(today)).map((m, i) => (
            <Reveal as="li" index={i} key={m.id} className={`${styles.entry} ${styles[m.status]}`}>
              <span className={styles.label}>
                {m.label}
                {m.status === 'current' ? (
                  <span className={styles.tag}>
                    {m.startsOn && m.startsOn <= today ? 'Now' : 'Next'}
                  </span>
                ) : null}
                {m.status === 'past' ? <span className="sr-only"> (done)</span> : null}
              </span>
              <span className={styles.date}>
                {isTBA(m.date) ? <TBA /> : m.date}
                {m.detail && !isTBA(m.detail.value) ? `, ${m.detail.value}` : null}
              </span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
