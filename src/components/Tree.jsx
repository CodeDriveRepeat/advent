import { memo } from 'react'
import { TOTAL_DAYS } from '../lib/calendar'
import './Tree.css'

const ROWS = [
  { y: 82, count: 2 },
  { y: 112, count: 4 },
  { y: 142, count: 5 },
  { y: 172, count: 6 },
  { y: 202, count: 7 },
]
const COLORS = ['#E53935', '#FFD54F', '#42A5F5', '#EC407A', '#AB47BC', '#26C6DA']

const halfWidth = (y) => (86 * (y - 28)) / 190

// Ornament positions, computed once. Scattered so each new door lands
// somewhere different on the tree.
const SCATTER = [12, 3, 20, 7, 16, 1, 23, 10, 5, 18, 14, 0, 21, 8, 2, 17, 11, 22, 6, 15, 4, 19, 9, 13]
const SPOTS = (() => {
  const spots = []
  ROWS.forEach(({ y, count }, r) => {
    const hw = halfWidth(y) * 0.78
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1)
      spots.push({ x: 100 - hw + t * hw * 2 + (r % 2 ? 4 : -4), y: y + ((i % 2) ? 5 : -3) })
    }
  })
  return SCATTER.map((i) => spots[i])
})()

function Tree({ opened, triviaScore, triviaTotal, onTimeCount }) {
  const openedCount = Object.keys(opened).length
  const starLit = openedCount === TOTAL_DAYS || Boolean(opened[TOTAL_DAYS])

  return (
    <section className="tree-card" aria-label="Your tree">
      <h2 className="tree-title">Your Tree</h2>
      <svg className="tree-svg" viewBox="0 0 200 250" role="img"
        aria-label={`${openedCount} of ${TOTAL_DAYS} ornaments hung`}>
        <defs>
          <linearGradient id="treeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2e8b57" />
            <stop offset="1" stopColor="#14532d" />
          </linearGradient>
          <radialGradient id="starGlow">
            <stop offset="0" stopColor="#fff6c2" stopOpacity="0.95" />
            <stop offset="1" stopColor="#ffd54f" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="88" y="214" width="24" height="24" rx="3" fill="#6d4423" />
        <path d="M100 28 L150 100 L132 100 L170 160 L150 160 L186 218 L14 218 L50 160 L30 160 L68 100 L50 100 Z"
          fill="url(#treeGrad)" stroke="#0e3d22" strokeWidth="2" strokeLinejoin="round" />

        {/* garland */}
        <path d="M64 110 Q100 128 138 104 M44 168 Q100 192 158 164" fill="none"
          stroke="rgba(245,201,106,0.55)" strokeWidth="2" strokeDasharray="1 5" strokeLinecap="round" />

        {SPOTS.map((spot, i) => {
          const day = i + 1
          const entry = opened[day]
          const color = COLORS[i % COLORS.length]
          return entry ? (
            <g key={day} className="ornament ornament-on" style={{ '--c': color, animationDelay: `${(i % 6) * 0.35}s` }}>
              <circle cx={spot.x} cy={spot.y} r="6.5" fill={color} />
              <circle cx={spot.x - 2} cy={spot.y - 2} r="1.8" fill="rgba(255,255,255,0.75)" />
              {entry.onTime && <circle cx={spot.x} cy={spot.y} r="9" fill="none" stroke="#FFD54F" strokeWidth="1" opacity="0.8" />}
            </g>
          ) : (
            <circle key={day} cx={spot.x} cy={spot.y} r="5" className="ornament-empty" />
          )
        })}

        {starLit && <circle cx="100" cy="24" r="24" fill="url(#starGlow)" className="star-glow" />}
        <path className={starLit ? 'tree-star tree-star-lit' : 'tree-star'}
          d="M100 8 L104.7 19.5 L117 20.3 L107.5 28.2 L110.6 40.2 L100 33.5 L89.4 40.2 L92.5 28.2 L83 20.3 L95.3 19.5 Z" />
      </svg>

      <dl className="tree-stats">
        <div><dt>Doors</dt><dd>{openedCount}<small>/{TOTAL_DAYS}</small></dd></div>
        <div><dt>On time</dt><dd>{onTimeCount}<small>★</small></dd></div>
        <div><dt>Trivia</dt><dd>{triviaScore}<small>/{triviaTotal}</small></dd></div>
      </dl>
      <p className="tree-hint">
        {starLit ? 'The star is shining. Merry Christmas! 🎄' : 'Every door hangs an ornament. Open Door 24 to light the star.'}
      </p>
    </section>
  )
}

export default memo(Tree)
