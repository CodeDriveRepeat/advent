import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Door from './components/Door'
import DoorModal from './components/DoorModal'
import Tree from './components/Tree'
import Snow from './components/Snow'
import Burst from './components/Burst'
import Countdown from './components/Countdown'
import { doors, layout } from './data/doors'
import { TOTAL_DAYS, daysUntilDoor, getSeason, isUnlocked, readDayOverride } from './lib/calendar'
import { loadProgress, loadSound, saveProgress, saveSound } from './lib/storage'
import * as sfx from './lib/sound'
import './App.css'

const OPEN_DELAY_MS = 750
const TRIVIA_TOTAL = doors.filter((d) => d.bonus.type === 'trivia').length

function useClock(intervalMs) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs)
    const onVisible = () => document.visibilityState === 'visible' && setNow(new Date())
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      clearInterval(id)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [intervalMs])
  return now
}

function App() {
  const override = useMemo(readDayOverride, [])
  const now = useClock(30_000) // keeps unlocks correct if the tab stays open past midnight
  const season = getSeason(now, override)
  const { year } = season

  const [progress, setProgress] = useState(() => loadProgress(year))
  const [progressYear, setProgressYear] = useState(year)
  const [sound, setSound] = useState(loadSound)
  const [selected, setSelected] = useState(null)
  const [infoOpen, setInfoOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [shaking, setShaking] = useState(null)
  const [confirmReset, setConfirmReset] = useState(false)

  const burst = useRef(null)
  const opening = useRef(new Set())
  const soundRef = useRef(sound)
  soundRef.current = sound

  // New season (e.g. tab left open into a new year): load that year's progress.
  if (progressYear !== year) {
    setProgressYear(year)
    setProgress(loadProgress(year))
  }

  useEffect(() => { saveProgress(year, progress) }, [year, progress])
  useEffect(() => { saveSound(sound) }, [sound])
  useEffect(() => { document.title = `Advent Calendar ${year}` }, [year])

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 2800)
    return () => clearTimeout(id)
  }, [toast])

  const play = (fn) => soundRef.current && fn()
  const showToast = (text) => setToast({ text, id: Date.now() })

  const openedCount = Object.keys(progress.opened).length
  const onTimeCount = Object.values(progress.opened).filter((o) => o.onTime).length
  const triviaScore = Object.entries(progress.trivia)
    .filter(([n, a]) => doors[n - 1]?.bonus.type === 'trivia' && doors[n - 1].bonus.answer === a).length

  const handleDoorClick = useCallback((n, el) => {
    if (progress.opened[n]) {
      setSelected(n)
      return
    }
    if (!isUnlocked(n, season)) {
      const days = daysUntilDoor(n, now, season)
      setShaking(n)
      setTimeout(() => setShaking((s) => (s === n ? null : s)), 450)
      play(sfx.playLocked)
      showToast(`No peeking! Door ${n} opens in ${days} day${days === 1 ? '' : 's'}. 🤫`)
      return
    }
    if (opening.current.has(n)) return
    opening.current.add(n)

    const willComplete = openedCount + 1 === TOTAL_DAYS
    setProgress((p) => ({
      ...p,
      opened: { ...p.opened, [n]: { onTime: n === season.todayDoor, at: new Date().toISOString() } },
    }))

    const rect = el.getBoundingClientRect()
    burst.current?.confetti(rect.left + rect.width / 2, rect.top + rect.height / 2)
    if (n === TOTAL_DAYS || willComplete) {
      burst.current?.fireworks()
      play(sfx.playFinale)
      if (willComplete) showToast('You opened every door! The tree is complete. 🎄✨')
    } else {
      play(sfx.playOpen)
    }

    setTimeout(() => {
      opening.current.delete(n)
      setSelected(n)
    }, OPEN_DELAY_MS)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress.opened, season.unlockedThrough, season.todayDoor, season.year, now, openedCount])

  const handleAnswer = (i) => {
    const n = selected
    if (progress.trivia[n] != null) return
    setProgress((p) => ({ ...p, trivia: { ...p.trivia, [n]: i } }))
    const correct = doors[n - 1].bonus.answer === i
    play(correct ? sfx.playCorrect : sfx.playWrong)
    if (correct) burst.current?.confetti(window.innerWidth / 2, window.innerHeight / 2, 40)
  }

  const openedList = useMemo(
    () => Object.keys(progress.opened).map(Number).sort((a, b) => a - b),
    [progress.opened],
  )
  const idx = openedList.indexOf(selected)
  const prevDay = idx > 0 ? openedList[idx - 1] : null
  const nextDay = idx >= 0 && idx < openedList.length - 1 ? openedList[idx + 1] : null
  const closeModal = useCallback(() => setSelected(null), [])
  const goPrev = useCallback(() => prevDay && setSelected(prevDay), [prevDay])
  const goNext = useCallback(() => nextDay && setSelected(nextDay), [nextDay])

  const resetProgress = () => {
    if (!confirmReset) {
      setConfirmReset(true)
      return
    }
    setProgress({ opened: {}, trivia: {} })
    setConfirmReset(false)
    setInfoOpen(false)
    showToast('Progress reset. Fresh snow! ❄️')
  }

  let subtitle
  if (season.unlockedThrough === 0) {
    const days = daysUntilDoor(1, now, season)
    subtitle = `The first door opens on December 1. Just ${days} day${days === 1 ? '' : 's'} to go!`
  } else if (season.todayDoor && !progress.opened[season.todayDoor]) {
    subtitle = `Door ${season.todayDoor} is ready for you. Find it on the calendar!`
  } else if (openedCount === TOTAL_DAYS) {
    subtitle = 'Every door is open. Merry Christmas!'
  } else {
    subtitle = 'Find today\'s door, open it, and hang an ornament on your tree.'
  }

  return (
    <div className="app">
      <div className="sky" aria-hidden="true">
        <div className="moon" />
        <div className="stars" />
        <div className="hills" />
      </div>
      <Snow />

      <header className="header">
        <div className="toolbar">
          <span className="date-chip">
            {now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
            {override != null && <em> · preview: day {override}</em>}
          </span>
          <div className="toolbar-actions">
            <button type="button" className="icon-btn" onClick={() => setSound((s) => !s)}
              aria-label={sound ? 'Mute sounds' : 'Turn sounds on'} aria-pressed={sound}>
              {sound ? '🔊' : '🔇'}
            </button>
            <button type="button" className="icon-btn" onClick={() => setInfoOpen(true)} aria-label="About">
              ?
            </button>
          </div>
        </div>

        <motion.h1 className="title" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
          <span className="title-small">Advent</span>
          <span className="title-year">{year}</span>
        </motion.h1>
        <p className="subtitle">{subtitle}</p>
        <Countdown />
      </header>

      <div className="layout">
        <main className="calendar" aria-label="Advent calendar doors">
          <div className="calendar-grid">
            {layout.map((door) => (
              <Door
                key={door.number}
                door={door}
                isOpen={Boolean(progress.opened[door.number])}
                isLocked={!isUnlocked(door.number, season)}
                isToday={door.number === season.todayDoor}
                onTime={Boolean(progress.opened[door.number]?.onTime)}
                shaking={shaking === door.number}
                onClick={handleDoorClick}
              />
            ))}
          </div>
        </main>

        <aside className="sidebar">
          <Tree opened={progress.opened} onTimeCount={onTimeCount}
            triviaScore={triviaScore} triviaTotal={TRIVIA_TOTAL} />
        </aside>
      </div>

      <footer className="footer">Made with ❤️ and a little bit of snow</footer>

      <AnimatePresence>
        {selected && (
          <DoorModal
            key="door-modal"
            door={doors[selected - 1]}
            year={year}
            onClose={closeModal}
            onPrev={prevDay ? goPrev : null}
            onNext={nextDay ? goNext : null}
            triviaAnswer={progress.trivia[selected]}
            onAnswer={handleAnswer}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {infoOpen && (
          <motion.div className="modal-overlay" onClick={() => { setInfoOpen(false); setConfirmReset(false) }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="info-card" role="dialog" aria-modal="true" aria-labelledby="info-title"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}>
              <button type="button" className="modal-close" onClick={() => setInfoOpen(false)} aria-label="Close">×</button>
              <h2 id="info-title">How it works</h2>
              <ul>
                <li><strong>One door a day.</strong> Door 1 opens December 1, Door 24 on Christmas Eve. Future doors stay locked.</li>
                <li><strong>Missed a day?</strong> No problem, past doors stay open for you to catch up.</li>
                <li><strong>Earn a star</strong> ★ for every door you open on its actual day.</li>
                <li><strong>Every door</strong> has a message plus a joke or a trivia question. Keep score!</li>
                <li><strong>Decorate your tree.</strong> Each door hangs an ornament. Door 24 lights the star.</li>
              </ul>
              <p className="info-small">Progress saves automatically in this browser. Use ← → to flip between opened doors and Esc to close.</p>
              <button type="button" className={`btn ${confirmReset ? 'btn-danger' : 'btn-ghost'}`} onClick={resetProgress}>
                {confirmReset ? 'Tap again to erase everything' : 'Reset progress'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div key={toast.id} className="toast" role="status"
            initial={{ opacity: 0, y: 30, x: '-50%' }} animate={{ opacity: 1, y: 0, x: '-50%' }} exit={{ opacity: 0, y: 20, x: '-50%' }}>
            {toast.text}
          </motion.div>
        )}
      </AnimatePresence>

      <Burst ref={burst} />
    </div>
  )
}

export default App
