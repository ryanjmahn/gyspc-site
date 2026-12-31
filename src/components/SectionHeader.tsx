import { m } from 'framer-motion'
import { useRef } from 'react'
import { useInViewOnce } from '../hooks/useInViewOnce'
import styles from './SectionHeader.module.css'

/** Section title; slides up from behind its own baseline the first time it's seen. */
export function SectionHeader({ id, title }: { id: string; title: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const { play, reduced } = useInViewOnce(ref, 0.5)
  return (
    <h2 ref={ref} id={`${id}-title`} className={styles.title}>
      {reduced ? (
        title
      ) : (
        <m.span
          className={styles.text}
          initial={{ y: '115%' }}
          animate={play ? { y: 0 } : undefined}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {title}
        </m.span>
      )}
    </h2>
  )
}
