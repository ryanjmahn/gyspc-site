import { Button } from '../components/Button'
import { InstagramIcon } from '../components/InstagramIcon'
import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'
import { contact, isTBA, partners, sections } from '../content/site'
import styles from './Partners.module.css'

/** Partner logos once there are any, and always a way to become one. */
export function Partners() {
  const { id, title } = sections.partners
  return (
    <section id={id} className="section band" aria-labelledby={`${id}-title`}>
      <div className="container">
        <SectionHeader id={id} title={title} />
        {partners.logos.length > 0 ? (
          <ul className={styles.logos}>
            {partners.logos.map((p, i) => (
              <Reveal as="li" index={i} key={p.name} className={styles.logo}>
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noopener noreferrer">
                    <img src={p.src} alt={p.name} loading="lazy" />
                  </a>
                ) : (
                  <img src={p.src} alt={p.name} loading="lazy" />
                )}
              </Reveal>
            ))}
          </ul>
        ) : null}
        <Reveal className={styles.invite}>
          <div>
            <h3 className={styles.heading}>{partners.invite}</h3>
            <p>{partners.text}</p>
          </div>
          {isTBA(contact.email) ? (
            <Button href={contact.instagram.url}>
              <InstagramIcon /> Message us
            </Button>
          ) : (
            <Button href={`mailto:${contact.email}`}>Email us</Button>
          )}
        </Reveal>
      </div>
    </section>
  )
}
