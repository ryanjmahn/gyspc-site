import { Button } from '../components/Button'
import { Globe } from '../components/Globe'
import { HostMark } from '../components/HostMark'
import { RegisterButton } from '../components/RegisterButton'
import { hero, heroDataLine, hosts, tracks } from '../content/site'
import styles from './Hero.module.css'

const trackAccents = tracks.map((t) => t.accent)

/** One stage: the question, with the logo's globe rising beneath it. */
export function Hero() {
  const { lead, struck, inserted } = hero.headline

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={`panel-dark ${styles.stage}`}>
        <h1 id="hero-title" className={styles.headline}>
          <span>{lead}</span> <del className={styles.struck}>{struck}</del>{' '}
          <ins className={styles.inserted}>{inserted}</ins>
        </h1>
        <p className={styles.lede}>{hero.lede}</p>
        <div className={styles.ctas}>
          <RegisterButton />
          <Button variant="ghost" href={`#${hero.secondaryCta.section}`}>
            {hero.secondaryCta.label} <span aria-hidden="true">↓</span>
          </Button>
        </div>
        <div className={styles.globe}>
          <Globe label={hero.globeLabel} satellites={trackAccents} />
        </div>
      </div>

      <div className={`container ${styles.strip}`}>
        <p className={styles.hosted}>
          Hosted by
          {hosts.map((h) => (
            <HostMark key={h.id} host={h} />
          ))}
        </p>
        <p>{heroDataLine}</p>
      </div>
    </section>
  )
}
