// Tiny Web Audio synth: no audio files to ship or load.
let ctx = null

function audio() {
  if (typeof window === 'undefined') return null
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return null
  if (!ctx) ctx = new AC()
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function tone(freq, start, duration, { type = 'sine', gain = 0.18 } = {}) {
  const ac = audio()
  if (!ac) return
  const t = ac.currentTime + start
  const osc = ac.createOscillator()
  const amp = ac.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t)
  amp.gain.setValueAtTime(0.0001, t)
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.015)
  amp.gain.exponentialRampToValueAtTime(0.0001, t + duration)
  osc.connect(amp).connect(ac.destination)
  osc.start(t)
  osc.stop(t + duration + 0.05)
}

// Sleigh-bell style sparkle arpeggio
export function playOpen() {
  const notes = [784, 988, 1175, 1568]
  notes.forEach((f, i) => {
    tone(f, i * 0.07, 0.6, { type: 'triangle', gain: 0.12 })
    tone(f * 2, i * 0.07, 0.25, { type: 'sine', gain: 0.04 })
  })
}

export function playLocked() {
  tone(220, 0, 0.12, { type: 'square', gain: 0.05 })
  tone(185, 0.1, 0.18, { type: 'square', gain: 0.05 })
}

export function playCorrect() {
  ;[659, 880, 1319].forEach((f, i) => tone(f, i * 0.09, 0.4, { type: 'triangle', gain: 0.12 }))
}

export function playWrong() {
  tone(330, 0, 0.2, { type: 'sawtooth', gain: 0.04 })
  tone(247, 0.15, 0.3, { type: 'sawtooth', gain: 0.04 })
}

// First phrase of "Jingle Bells" (traditional, public domain) for the finale
export function playFinale() {
  const E = 659, G = 784, C = 523, D = 587
  const seq = [E, E, E, 0, E, E, E, 0, E, G, C, D, E]
  const lens = [1, 1, 2, 0, 1, 1, 2, 0, 1, 1, 1.5, 0.5, 3]
  let t = 0
  seq.forEach((f, i) => {
    const d = lens[i] * 0.16
    if (f) tone(f, t, d + 0.15, { type: 'triangle', gain: 0.13 })
    t += f ? d : 0.12
  })
}
