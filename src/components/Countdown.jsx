import { useEffect, useState } from 'react'
import { msUntilChristmas, splitDuration } from '../lib/calendar'

// Owns its own 1s timer so the rest of the app doesn't re-render every second.
function Countdown() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const ms = msUntilChristmas(now)
  if (ms === 0) {
    return <div className="countdown countdown-done">🎉 Merry Christmas! 🎉</div>
  }

  const { days, hours, minutes, seconds } = splitDuration(ms)
  const units = [
    ['days', days],
    ['hrs', hours],
    ['min', minutes],
    ['sec', seconds],
  ]

  return (
    <div className="countdown" aria-label={`${days} days, ${hours} hours, ${minutes} minutes until Christmas`}>
      {units.map(([label, value]) => (
        <div key={label} className="countdown-unit">
          <span className="countdown-value">{String(value).padStart(2, '0')}</span>
          <span className="countdown-label">{label}</span>
        </div>
      ))}
      <span className="countdown-caption">until Christmas</span>
    </div>
  )
}

export default Countdown
