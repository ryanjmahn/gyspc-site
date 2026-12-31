import { Button } from '../components/Button'
import { InstagramIcon } from '../components/InstagramIcon'
import { RegisterButton } from '../components/RegisterButton'
import { closing, contact, identity, isTBA, sections } from '../content/site'
import styles from './ClosingCTA.module.css'

/** Two panels: register, and follow on Instagram. */
export function ClosingCTA() {
  const { id } = sections.register
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <div className={`container ${styles.grid}`}>
        <div className={`panel-dark ${styles.panel}`}>
          <h2 id={`${id}-title`} className={styles.line}>
            {closing.line}
          </h2>
          <div className={styles.actions}>
            <RegisterButton />
            {isTBA(contact.email) ? null : <a href={`mailto:${contact.email}`}>{contact.email}</a>}
          </div>
        </div>
        <div className={`${styles.panel} ${styles.instagram}`}>
          <img src={identity.logo} alt="" width={150} height={150} />
          <div>
            <h3 className={styles.handle}>{contact.instagram.handle}</h3>
            <p>{closing.instagram}</p>
          </div>
          <Button href={contact.instagram.url}>
            <InstagramIcon /> Follow on Instagram
          </Button>
        </div>
      </div>
    </section>
  )
}
