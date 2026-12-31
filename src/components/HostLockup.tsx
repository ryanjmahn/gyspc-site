import { useRef } from 'react'
import { hosts } from '../content/site'
import { useInViewOnce } from '../hooks/useInViewOnce'
import { HostMark } from './HostMark'
import styles from './HostLockup.module.css'

/** IES × STEMise: the hosts roll in from either side, and the × lands where they meet. */
export function HostLockup() {
  const ref = useRef<HTMLDivElement>(null)
  const { play } = useInViewOnce(ref, 0.7)
  const [left, right] = hosts

  return (
    <div ref={ref} className={`${styles.lockup} ${play ? styles.play : ''}`}>
      <span className={styles.left}>
        <HostMark host={left} />
      </span>
      <svg viewBox="0 0 40 40" className={styles.cross} role="img" aria-label="and">
        <path d="M6 6L34 34" pathLength="1" />
        <path d="M34 6L6 34" pathLength="1" />
      </svg>
      <span className={styles.right}>
        <HostMark host={right} />
      </span>
    </div>
  )
}
