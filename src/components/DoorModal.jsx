import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Character from './Character'
import './DoorModal.css'

function Joke({ bonus }) {
  const [revealed, setRevealed] = useState(false)
  return (
    <div className="bonus bonus-joke">
      <span className="bonus-tag">Holiday joke</span>
      <p className="bonus-q">{bonus.q}</p>
      <AnimatePresence initial={false}>
        {revealed ? (
          <motion.p key="a" className="bonus-a"
            initial={{ opacity: 0, y: 8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }}>
            {bonus.a}
          </motion.p>
        ) : (
          <motion.button key="btn" type="button" className="btn btn-gold" onClick={() => setRevealed(true)}
            exit={{ opacity: 0, scale: 0.9 }}>
            Reveal punchline
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}

function Trivia({ bonus, answer, onAnswer }) {
  const answered = answer != null
  return (
    <div className="bonus bonus-trivia">
      <span className="bonus-tag">Daily trivia</span>
      <p className="bonus-q">{bonus.q}</p>
      <div className="trivia-options">
        {bonus.options.map((opt, i) => {
          let cls = 'trivia-option'
          if (answered && i === bonus.answer) cls += ' is-correct'
          else if (answered && i === answer) cls += ' is-wrong'
          return (
            <button key={opt} type="button" className={cls} disabled={answered} onClick={() => onAnswer(i)}>
              {opt}
            </button>
          )
        })}
      </div>
      {answered && (
        <motion.p className="trivia-result" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
          <strong>{answer === bonus.answer ? 'Correct! 🎉' : 'Not quite!'}</strong> {bonus.fact}
        </motion.p>
      )}
    </div>
  )
}

function DoorModal({ door, year, onClose, onPrev, onNext, triviaAnswer, onAnswer }) {
  const closeRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft' && onPrev) onPrev()
      else if (e.key === 'ArrowRight' && onNext) onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onPrev, onNext])

  useEffect(() => {
    closeRef.current?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  return (
    <motion.div
      className="modal-overlay"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <motion.div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.85, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        style={{ '--char': door.character.color }}
      >
        <button ref={closeRef} type="button" className="modal-close" onClick={onClose} aria-label="Close">×</button>

        <p className="modal-eyebrow">December {door.number}, {year}</p>
        <h2 id="modal-title" className="modal-title">{door.character.name}</h2>

        <Character key={door.number} character={door.character} />

        <motion.p
          key={`msg-${door.number}`}
          className="modal-message"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          {door.message}
        </motion.p>

        {door.bonus.type === 'joke'
          ? <Joke key={door.number} bonus={door.bonus} />
          : <Trivia key={door.number} bonus={door.bonus} answer={triviaAnswer} onAnswer={onAnswer} />}

        <div className="modal-nav">
          <button type="button" className="btn btn-ghost" onClick={onPrev} disabled={!onPrev}>‹ Previous</button>
          <button type="button" className="btn btn-ghost" onClick={onNext} disabled={!onNext}>Next ›</button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default DoorModal
