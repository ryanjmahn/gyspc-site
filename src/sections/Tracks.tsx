import { useRef } from 'react'
import { SectionHeader } from '../components/SectionHeader'
import { TrackDiagram } from '../components/TrackDiagram'
import { sections, tracks, tracksNote, type Track } from '../content/site'
import { useInViewOnce } from '../hooks/useInViewOnce'
import styles from './Tracks.module.css'

function TrackCard({ track }: { track: Track }) {
  const ref = useRef<HTMLLIElement>(null)
  const { play } = useInViewOnce(ref, 0.5)
  return (
    <li ref={ref} className={`panel-dark accent-${track.accent} ${styles.track}`}>
      <div className={styles.text}>
        <h3 className={styles.name}>{track.name}</h3>
        <p className={styles.question}>{track.question}</p>
        <p className={styles.topics}>
          <span className="sr-only">Topics: </span>
          {track.topics.join(', ')}
        </p>
      </div>
      <TrackDiagram id={track.illustration} label={track.illustrationLabel} play={play} />
    </li>
  )
}

/** One card per track; on larger screens each slides over the one before. */
export function Tracks() {
  const { id, title } = sections.tracks
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container">
        <SectionHeader id={id} title={title} />
        <ul className={styles.list}>
          {tracks.map((t) => (
            <TrackCard key={t.id} track={t} />
          ))}
        </ul>
        <p className={styles.note}>{tracksNote}</p>
      </div>
    </section>
  )
}
