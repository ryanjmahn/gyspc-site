import { contact, footer, hosts, identity, isTBA, nav } from '../content/site'
import { HostMark } from './HostMark'
import { InstagramIcon } from './InstagramIcon'
import { MaybeText } from './TBA'
import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <img src={identity.logo} alt="" width={150} height={150} />
          <div>
            <p className={styles.wordmark}>{identity.shortName}</p>
            <p>{identity.name}</p>
          </div>
        </div>

        <nav aria-labelledby="f-explore">
          <h2 id="f-explore" className={styles.heading}>
            {footer.explore}
          </h2>
          <ul className={styles.explore}>
            {nav.map((n) => (
              <li key={n.section}>
                <a href={`#${n.section}`}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={styles.heading}>{footer.hosts}</h2>
          <ul>
            {hosts.map((h) => (
              <li key={h.id}>
                {isTBA(h.url) ? (
                  <HostMark host={h} />
                ) : (
                  <a href={h.url} target="_blank" rel="noopener noreferrer">
                    <HostMark host={h} />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={styles.heading}>{footer.contact}</h2>
          <ul>
            <li>
              <a
                className={styles.instagram}
                href={contact.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <InstagramIcon /> {contact.instagram.handle}
              </a>
            </li>
            <li>
              {isTBA(contact.email) ? (
                <>
                  Email: <MaybeText value={contact.email} />
                </>
              ) : (
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              )}
            </li>
          </ul>
        </div>
      </div>

      <p className={`container ${styles.bottom}`}>
        © {footer.copyrightYear} {identity.name}
      </p>
    </footer>
  )
}
