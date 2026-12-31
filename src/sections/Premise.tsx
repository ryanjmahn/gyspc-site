import { m, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { PolicySymbol } from '../components/PolicySymbol'
import { Reveal } from '../components/Reveal'
import { premise, sections } from '../content/site'
import { useReducedMotion } from '../hooks/useReducedMotion'
import styles from './Premise.module.css'

const words = premise.manifesto.join(' ').split(' ')

function Word({ word, at, progress }: { word: string; at: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [at, at + 0.08], [0.18, 1])
  return <m.span style={{ opacity }}>{word} </m.span>
}

/** What the competition is, lit word by word as it's scrolled through, then how an entry works. */
export function Premise() {
  const { id, title } = sections.premise
  const ref = useRef<HTMLParagraphElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] })

  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container">
        <h2 id={`${id}-title`} className="sr-only">
          {title}
        </h2>
        <p ref={ref} className={styles.statement}>
          {reduced
            ? words.join(' ')
            : words.map((w, i) => (
                <Word key={i} word={w} at={(i / words.length) * 0.92} progress={scrollYProgress} />
              ))}
        </p>
        <ol className={styles.process} aria-label="How an entry works">
          {premise.process.map((step, i) => (
            <Reveal as="li" index={i * 1.5} key={step.label} className={styles.step}>
              <span className={styles.stepIcon}>
                <PolicySymbol name={step.symbol} size={26} />
              </span>
              <strong className={styles.stepLabel}>{step.label}</strong>
              <span className={styles.stepText}>{step.text}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
