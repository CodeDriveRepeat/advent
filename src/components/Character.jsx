import { motion } from 'framer-motion'

// Sparkle offsets are fixed so re-renders don't make them jump.
const SPARKLES = Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2
  return { x: Math.cos(a) * 80, y: Math.sin(a) * 80, delay: i * 0.08 }
})

function Character({ character }) {
  return (
    <div className="character">
      <motion.div
        className="character-glow"
        style={{ background: character.color }}
        animate={{ scale: [1, 1.25, 1], opacity: [0.45, 0.8, 0.45] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      />
      {SPARKLES.map((s, i) => (
        <motion.span
          key={i}
          className="character-sparkle"
          initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
          animate={{ opacity: [0, 1, 0], x: s.x, y: s.y, scale: [0, 1.2, 0.4] }}
          transition={{ duration: 1.3, delay: 0.25 + s.delay, ease: 'easeOut' }}
        >
          ✦
        </motion.span>
      ))}
      <motion.div
        className="character-emoji"
        initial={{ scale: 0, rotate: -160 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.1 }}
      >
        <motion.span
          style={{ display: 'inline-block' }}
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        >
          {character.emoji}
        </motion.span>
      </motion.div>
    </div>
  )
}

export default Character
