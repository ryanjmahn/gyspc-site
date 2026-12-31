import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'
import { TBA } from '../components/TBA'
import { judging, prizes, sections } from '../content/site'
import styles from './Judging.module.css'

/** a ruled two-column table: criteria on the left, prizes on the right. */
export function Judging() {
  const { id, title } = sections.judging
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container">
        <SectionHeader id={id} title={title} />

        <div className={styles.table}>
          <Reveal className={styles.col} index={0}>
            <h3 className={styles.colHead}>Judging criteria</h3>
            {judging.criteria.length === 0 ? (
              <p className={styles.row}>
                <TBA />
              </p>
            ) : (
              <ol className={styles.rows}>
                {judging.criteria.map((c) => (
                  <li key={c} className={styles.row}>
                    {c}
                  </li>
                ))}
              </ol>
            )}
          </Reveal>

          <Reveal className={styles.col} index={1}>
            <h3 className={styles.colHead}>Prizes</h3>
            {prizes.length === 0 ? (
              <p className={styles.row}>
                <TBA />
              </p>
            ) : (
              <ul className={styles.rows}>
                {prizes.map((p) => (
                  <li key={p.title} className={styles.row}>
                    <strong className={styles.prize}>{p.title}</strong>
                    <span>{p.description}</span>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        </div>

        {judging.judges.length > 0 ? (
          <div className={styles.judges}>
            <h3 className={styles.colHead}>Judges</h3>
            <ul className={styles.judgeList}>
              {judging.judges.map((j) => (
                <li key={j.name}>
                  <span className={styles.judgeName}>{j.name}</span>
                  <span className={styles.judgeAff}>{j.affiliation}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  )
}
