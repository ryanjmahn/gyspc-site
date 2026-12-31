import type { SVGProps } from 'react'
import type { SymbolName } from '../content/site'

/**
 * Line symbols for policy and change, drawn on a 24px grid with 1.5px strokes
 * Colour follows `currentColor`.
 */
const SYMBOLS = {
  /** Justice, weighing evidence. */
  scales:
    'M12 3.5v16.5M8 20h8M4.5 7h15M12 3.5l-1.2 3.5h2.4zM4.5 7L2 13h5zM19.5 7L17 13h5zM2 13a2.5 2 0 0 0 5 0M17 13a2.5 2 0 0 0 5 0',
  /** A written proposal / bill. */
  document: 'M6 3h9l4 4v14H6zM15 3v4h4M9 11h7M9 14h7M9 17h4',
  /** Change: a cycle that turns. */
  cycle: 'M19.5 12a7.5 7.5 0 0 1-13 5.1M4.5 12a7.5 7.5 0 0 1 13-5.1M17.8 3.2v3.8H14M6.2 20.8V17H10',
  /** Evidence: a rising chart. */
  chart: 'M4 3.5V20h16.5M8 15.5l3.5-4.5 3 2.5 5-6.5',
} as const satisfies Record<SymbolName, string>

export function PolicySymbol({
  name,
  size = 24,
  title,
  ...rest
}: { name: SymbolName; size?: number; title?: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      {...rest}
    >
      <path d={SYMBOLS[name]} />
    </svg>
  )
}
