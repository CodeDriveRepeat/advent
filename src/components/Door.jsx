import { memo } from 'react'
import './Door.css'

function Door({ door, isOpen, isLocked, isToday, onTime, shaking, onClick }) {
  const state = isOpen ? 'open' : isLocked ? 'locked' : 'ready'
  const label = isOpen
    ? `Day ${door.number}, opened. Show surprise.`
    : isLocked
      ? `Day ${door.number}, locked`
      : `Open day ${door.number}`

  return (
    <button
      type="button"
      className={[
        'door',
        `door-${door.size}`,
        `door-${state}`,
        `palette-${door.palette}`,
        isToday ? 'door-today' : '',
        shaking ? 'door-shake' : '',
      ].join(' ')}
      onClick={(e) => onClick(door.number, e.currentTarget)}
      aria-label={label}
    >
      <span className="door-inside" aria-hidden="true">
        <span className="door-emoji">{door.character.emoji}</span>
        {onTime && <span className="door-ontime" title="Opened on the day">★</span>}
      </span>

      <span className="door-leaf" aria-hidden="true">
        <span className="door-leaf-front">
          <span className="door-frame" />
          <span className="door-number">{door.number}</span>
          {isLocked && <span className="door-lock">🔒</span>}
          {isToday && !isOpen && <span className="door-badge">Today</span>}
          <span className="door-knob" />
        </span>
        <span className="door-leaf-back" />
      </span>
    </button>
  )
}

export default memo(Door)
