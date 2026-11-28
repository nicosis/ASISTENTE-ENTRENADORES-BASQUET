// The season's periods (preseason, mesocycles and recesses) come only from the `plan_phases` tab.

/** The plan starts on the third Monday in August of the starting year. */
export function getAnnualSeasonStart(year: number): string {
  if (!Number.isInteger(year) || year < 1000 || year > 9999) {
    throw new RangeError('Season year must be a four-digit year.')
  }
  const augustFirst = new Date(Date.UTC(year, 7, 1))
  const firstMonday = 1 + ((8 - augustFirst.getUTCDay()) % 7)
  return new Date(Date.UTC(year, 7, firstMonday + 14)).toISOString().slice(0, 10)
}

export function getCurrentSeasonStart(today: Date = new Date()): string {
  const year = today.getFullYear() - (today.getMonth() < 7 ? 1 : 0)
  return getAnnualSeasonStart(year)
}
