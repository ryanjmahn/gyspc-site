import type { CSSProperties, ReactNode } from 'react'
import type { IllustrationId } from '../content/site'
import styles from './TrackDiagram.module.css'

const vars = (v: Record<string, string | number>) => v as CSSProperties
const r1 = (n: number) => Math.round(n * 10) / 10
/** Many dots as one path: zero-length strokes with round caps. */
const dots = (points: number[][]) => points.map(([x, y]) => `M${r1(x)} ${r1(y)}h0`).join('')

/* ---- AI: one portrait, half of it generated ---- */

const inEllipse = (x: number, y: number, cx: number, cy: number, rx: number, ry: number) =>
  ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1

/** How dark the portrait is at a point, as a halftone dot size. */
function tone(x: number, y: number) {
  if (inEllipse(x, y, 270, 206, 13, 8) || inEllipse(x, y, 330, 206, 13, 8)) return 9
  if (inEllipse(x, y, 300, 268, 26, 7)) return 8
  if (inEllipse(x, y, 300, 212, 72, 92) && y > 158) return x > 322 ? 5 : 3.5
  if (inEllipse(x, y, 300, 184, 90, 102) && y < 215) return 9
  if (y > 298 && inEllipse(x, y, 300, 400, 138, 98)) return 7
  if (Math.abs(x - 300) < 34 && y > 270 && y < 310) return 5
  return 1.5
}

const halftone = new Map<number, number[][]>()
for (let y = 40; y < 390; y += 10)
  for (let x = 140; x < 470; x += 10) {
    const size = tone(x, y)
    halftone.set(size, [...(halftone.get(size) ?? []), [x, y]])
  }

const MESH =
  'M300 130L252 165L238 212L258 262L300 304L342 262L362 212L348 165ZM252 165L270 206L300 196L330 206L348 165M238 212L270 206L300 240L330 206L362 212M258 262L300 240L342 262M258 262L300 268L342 262M300 130V196'

function Deepfake() {
  return (
    <>
      <clipPath id="frame">
        <rect x="130" y="30" width="340" height="360" rx="24" />
      </clipPath>
      <g clipPath="url(#frame)">
        <rect x="130" y="30" width="340" height="360" className={styles.mid} />
        <path
          d="M162 400C166 326 232 318 266 302H334C368 318 434 326 438 400Z"
          className={styles.accent}
        />
        <path d="M266 262H334V304Q300 336 266 304Z" className={styles.skinShade} />
        <ellipse cx="300" cy="212" rx="72" ry="92" className={styles.skin} />
        <path
          d="M224 222C204 120 250 80 306 82C366 84 398 128 376 222C372 184 360 164 338 154C304 168 262 160 244 170C232 182 228 200 224 222Z"
          className={styles.deep}
        />
        <path d="M254 190Q270 180 286 189M314 189Q330 180 346 190" className={styles.feature} />
        <path
          d="M300 212L291 240Q300 247 309 240M276 266Q300 282 324 266"
          className={styles.feature}
        />
        <circle cx="270" cy="207" r="7" className={styles.deep} />
        <circle cx="330" cy="207" r="7" className={styles.deep} />

        <g className={styles.generated}>
          <rect x="130" y="30" width="340" height="372" className={styles.deep} />
          {[...halftone].map(([size, points]) => (
            <path key={size} d={dots(points)} strokeWidth={size} className={styles.redDots} />
          ))}
          <path d={MESH} className={styles.mesh} />
        </g>
      </g>
      <g className={styles.handle}>
        <path d="M300 22V398" />
        <circle cx="300" cy="350" r="19" />
        <path d="M295 343L288 350L295 357M305 343L312 350L305 357" />
      </g>
      <text x="130" y="426" className={styles.start}>
        Real person
      </text>
      <text x="470" y="426" className={`${styles.end} ${styles.red}`}>
        AI-generated
      </text>
    </>
  )
}

/* ---- Bioethics: a turning helix with one edited pair ---- */

const PAIRS = 17
const EDITED = 8

function GeneEdit() {
  return (
    <>
      {Array.from({ length: PAIRS }, (_, i) => (
        <g
          key={i}
          transform={`translate(${44 + i * 32} 225)`}
          className={i === EDITED ? styles.edited : undefined}
          style={vars({ '--turn': i / 11 })}
        >
          <path d="M0 -100V100" className={`${styles.rung} ${styles.spinRung}`} />
          <circle r="13" className={`${styles.accent} ${styles.spinA}`} />
          <circle r="13" className={`${styles.white} ${styles.spinB}`} />
        </g>
      ))}
      <rect x="276" y="98" width="48" height="254" rx="24" className={styles.focus} />
      <path d="M300 98V66" className={styles.redLine} />
      <text x="300" y="50" className={styles.red}>
        One edited gene
      </text>
      <text x="300" y="410">
        The rest of the DNA, unchanged
      </text>
    </>
  )
}

/* ---- Climate: reflecting sunlight with sprayed particles ---- */

const onArc = (deg: number, radius: number) => {
  const a = ((deg - 90) * Math.PI) / 180
  return [300 + Math.cos(a) * radius, 880 + Math.sin(a) * radius]
}
const particles = Array.from({ length: 130 }, (_, i) =>
  onArc(-25 + (i * 50) / 130, 652 + ((i * i * 7919 + i * 104729) % 997) / 24),
)
const RAYS = [
  [214, 212, 330, 40],
  [300, 203, 424, 40],
  [386, 212, 512, 60],
]

function EngineeredSky() {
  return (
    <>
      <clipPath id="sky">
        <rect width="600" height="440" rx="24" />
      </clipPath>
      <g clipPath="url(#sky)">
        <circle cx="300" cy="880" r="530" className={styles.mid} />
        <circle cx="300" cy="880" r="510" className={styles.accent} />
        <path
          d="M196 384V350H222V380M228 380V330H252V377M258 376V356H284V374M330 374V340H352V376M358 376V348H384V379M390 380V352H414V384"
          className={styles.deep}
        />
      </g>
      <circle cx="82" cy="72" r="58" className={styles.sunGlow} />
      <circle cx="82" cy="72" r="36" className={styles.sun} />
      {RAYS.map(([x, y, bx, by], i) => (
        <g key={x} style={vars({ '--i': i })}>
          <path d={`M${122 + i * 4} ${96 - i * 12}L${x} ${y}`} className={styles.ray} />
          <path d={`M${x} ${y}L${bx} ${by}`} className={`${styles.ray} ${styles.bounce}`} />
        </g>
      ))}
      <path d="M108 104L172 372" className={styles.ray} />
      <path d={dots(particles)} strokeWidth="6" className={styles.redDots} />
      <g className={styles.plane}>
        <path
          d="M0 0C10 -7 60 -8 78 0C60 7 10 7 0 0ZM36 -2L18 -26H28L54 -3ZM36 3L18 24H28L54 3ZM4 -2L-6 -16H2L16 -3Z"
          className={styles.white}
        />
      </g>
      <text x="2" y="158" className={styles.start}>
        Sunlight
      </text>
      <text x="586" y="34" className={styles.end}>
        Reflected to space
      </text>
      <text x="586" y="330" className={`${styles.end} ${styles.red}`}>
        Sprayed particles
      </text>
    </>
  )
}

/* ---- Future society: a city block under one camera ---- */

const U = 37
const iso = (x: number, y: number, z = 0) => [
  r1(300 + (x - y) * 0.866 * U),
  r1(118 + (x + y) * 0.5 * U - z * U),
]
const poly = (...points: number[][]) => points.map((p) => p.join(',')).join(' ')

/** The front row and column are low plazas, so the two watched streets stay in view. */
const HEIGHTS = [
  [2.6, 1.9, 1.3, 0.12],
  [2.1, 1.5, 0.9, 0.12],
  [1.4, 1, 0.5, 0.12],
  [0.12, 0.12, 0.12, 0.12],
]

function Building({ x, y, h }: { x: number; y: number; h: number }) {
  const s = 1.35
  const rows = Math.floor(h / 0.45)
  const windows = Array.from({ length: rows * 3 }, (_, i) => {
    const z = 0.3 + Math.floor(i / 3) * 0.45
    const at = 0.3 + (i % 3) * 0.38
    return (i * 7 + x * 3 + y) % 4 > 1 ? iso(x + at, y + s, z) : iso(x + s, y + at, z)
  })
  return (
    <>
      <polygon
        points={poly(iso(x, y + s), iso(x + s, y + s), iso(x + s, y + s, h), iso(x, y + s, h))}
        className={styles.wallLeft}
      />
      <polygon
        points={poly(iso(x + s, y), iso(x + s, y + s), iso(x + s, y + s, h), iso(x + s, y, h))}
        className={styles.wallRight}
      />
      <polygon
        points={poly(iso(x, y, h), iso(x + s, y, h), iso(x + s, y + s, h), iso(x, y + s, h))}
        className={styles.roof}
      />
      <path d={dots(windows)} strokeWidth="4" className={styles.windows} />
    </>
  )
}

/** People walking the two streets that cross under the camera. */
function Walkers({ className }: { className: string }) {
  return Array.from({ length: 10 }, (_, i) => {
    const along = i % 2 === 0
    const [x1, y1] = along ? iso(-0.4, 5.68) : iso(5.68, -0.4)
    const [x2, y2] = along ? iso(7.8, 5.68) : iso(5.68, 7.8)
    return (
      <circle
        key={i}
        r="6"
        className={`${styles.walker} ${className}`}
        style={vars({
          '--x1': `${x1}px`,
          '--y1': `${y1}px`,
          '--x2': `${x2}px`,
          '--y2': `${y2}px`,
          '--i': i,
        })}
      />
    )
  })
}

function SmartCity() {
  const [bx, by] = iso(5.68, 5.68)
  const [cx, cy] = iso(3.68, 3.68, 3.1)
  const [px, py] = iso(3.68, 3.68)
  const view: ReactNode = <ellipse cx={bx} cy={by} rx="86" ry="46" />
  return (
    <>
      <polygon
        points={poly(iso(-0.4, -0.4), iso(7.8, -0.4), iso(7.8, 7.8), iso(-0.4, 7.8))}
        className={styles.mid}
      />
      {HEIGHTS.flatMap((row, i) =>
        row.map((h, j) => <Building key={`${i}${j}`} x={i * 2} y={j * 2} h={h} />),
      )}
      <clipPath id="view">{view}</clipPath>
      <g className={styles.beam}>
        {view}
        <polygon points={poly([cx, cy], [bx - 85, by - 5], [bx + 85, by - 5])} />
      </g>
      <Walkers className={styles.white} />
      <g clipPath="url(#view)">
        <Walkers className={styles.redFill} />
      </g>
      <path d={`M${px} ${py}V${cy}`} className={styles.pole} />
      <rect x={cx - 20} y={cy - 16} width="40" height="22" rx="7" className={styles.white} />
      <circle cx={cx} cy={cy + 5} r="8" className={`${styles.redFill} ${styles.blink}`} />
      <circle cx="136" cy="420" r="6" className={styles.redFill} />
      <text x="152" y="426" className={`${styles.start} ${styles.red}`}>
        On camera
      </text>
      <circle cx="336" cy="420" r="6" className={styles.white} />
      <text x="352" y="426" className={styles.start}>
        Off camera
      </text>
    </>
  )
}

const DIAGRAMS = { ai: Deepfake, bio: GeneEdit, climate: EngineeredSky, society: SmartCity }

type Props = { id: IllustrationId; label: string; play: boolean }

/** One illustrated scene per track. Red marks the part policy has to deal with. Moves only in view. */
export function TrackDiagram({ id, label, play }: Props) {
  const Diagram = DIAGRAMS[id]
  return (
    <svg
      viewBox="0 0 600 440"
      className={`${styles.diagram} ${play ? '' : styles.paused}`}
      role="img"
      aria-label={label}
    >
      <Diagram />
    </svg>
  )
}
