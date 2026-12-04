// All localStorage access is wrapped so private mode, disabled storage or a
// corrupted value can never crash the app.

const key = (year) => `advent:v2:${year}`
const legacyKey = (year) => `adventDoors${year}`
const SOUND_KEY = 'advent:sound'

function read(k) {
  try {
    const raw = window.localStorage.getItem(k)
    return raw == null ? null : JSON.parse(raw)
  } catch {
    return null
  }
}

function write(k, value) {
  try {
    window.localStorage.setItem(k, JSON.stringify(value))
  } catch {
    // storage full or unavailable: progress just won't persist
  }
}

const empty = () => ({ opened: {}, trivia: {} })

export function loadProgress(year) {
  const saved = read(key(year))
  if (saved && typeof saved === 'object') {
    return {
      opened: saved.opened && typeof saved.opened === 'object' ? saved.opened : {},
      trivia: saved.trivia && typeof saved.trivia === 'object' ? saved.trivia : {},
    }
  }

  // Migrate the old format: a plain array of opened door numbers.
  const legacy = read(legacyKey(year))
  if (Array.isArray(legacy)) {
    const progress = empty()
    legacy
      .filter((n) => Number.isInteger(n) && n >= 1 && n <= 24)
      .forEach((n) => { progress.opened[n] = { onTime: false } })
    return progress
  }
  return empty()
}

export function saveProgress(year, progress) {
  write(key(year), progress)
}

export function loadSound() {
  const v = read(SOUND_KEY)
  return typeof v === 'boolean' ? v : true
}

export function saveSound(on) {
  write(SOUND_KEY, on)
}
