import { isTBA, type Maybe } from '../content/site'
import styles from './TBA.module.css'

/** Placeholder for facts that aren't public yet. */
export function TBA() {
  return <span className={styles.tba}>To be announced</span>
}

/** Renders the value, or the placeholder while it's still unknown. */
export function MaybeText({ value }: { value: Maybe<string> }) {
  return isTBA(value) ? <TBA /> : <>{value}</>
}
