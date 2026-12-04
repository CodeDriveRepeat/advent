export const TOTAL_DAYS = 24

const DAY_MS = 24 * 60 * 60 * 1000

// Reads ?day=N (0-24) or ?day=all from the URL so you can preview the
// calendar outside of December. Returns null when no override is set.
export function readDayOverride() {
  if (typeof window === 'undefined') return null
  const raw = new URLSearchParams(window.location.search).get('day')
  if (raw == null) return null
  if (raw === 'all') return TOTAL_DAYS
  const n = Number.parseInt(raw, 10)
  return Number.isFinite(n) ? Math.max(0, Math.min(TOTAL_DAYS, n)) : null
}

// Describes where we are in the advent season for a given moment.
// January still belongs to the previous December's calendar, so people can
// revisit their doors after the holidays.
export function getSeason(now, override = null) {
  const month = now.getMonth()
  const date = now.getDate()
  const year = month === 0 ? now.getFullYear() - 1 : now.getFullYear()

  let unlockedThrough
  if (override != null) unlockedThrough = override
  else if (month === 11) unlockedThrough = Math.min(date, TOTAL_DAYS)
  else if (month === 0) unlockedThrough = TOTAL_DAYS
  else unlockedThrough = 0

  let todayDoor = null
  if (override != null) todayDoor = override > 0 && override <= TOTAL_DAYS ? override : null
  else if (month === 11 && date <= TOTAL_DAYS) todayDoor = date

  return { year, unlockedThrough, todayDoor, override: override != null }
}

export function isUnlocked(day, season) {
  return day <= season.unlockedThrough
}

// Whole days until a locked door opens (based on local midnight).
export function daysUntilDoor(day, now, season) {
  if (season.override) return Math.max(1, day - season.unlockedThrough)
  const opens = new Date(season.year, 11, day)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  return Math.max(1, Math.round((opens - today) / DAY_MS))
}

// Milliseconds until the next Christmas morning (or 0 on Christmas Day).
export function msUntilChristmas(now) {
  const y = now.getFullYear()
  const xmas = new Date(y, 11, 25)
  const boxing = new Date(y, 11, 26)
  if (now >= xmas && now < boxing) return 0
  const target = now >= boxing ? new Date(y + 1, 11, 25) : xmas
  return target - now
}

export function splitDuration(ms) {
  const s = Math.max(0, Math.floor(ms / 1000))
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  }
}
