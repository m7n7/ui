/*
 * Simulated prices, not a record of the market. Each morning walks at random,
 * and on gotobi days the dollar also falls by about 3 hundredths of a percent
 * from 09:55 to 10:20, the size of the fall the strategy looks for
 */

const DAY = 24 * 60 * 60 * 1000
const FIRST_DAY = Date.parse("2025-11-03")
const LAST_DAY = Date.parse("2026-10-30")

/** What a holiday API returns: the days Japanese banks are closed */
const SAMPLE_HOLIDAYS = [
  "2025-11-03",
  "2025-11-24",
  "2026-01-01",
  "2026-01-02",
  "2026-01-12",
  "2026-02-11",
  "2026-02-23",
  "2026-03-20",
  "2026-04-29",
  "2026-05-04",
  "2026-05-05",
  "2026-05-06",
  "2026-07-20",
  "2026-08-11",
  "2026-09-21",
  "2026-09-22",
  "2026-09-23",
  "2026-10-12",
]

type Quote = { date: string; time: string; bid: number; ask: number }

/** A random number from 0 to 1, the same ones on every load (mulberry32) */
const buildRandom = (seed: number) => {
  let state = seed

  return () => {
    state = (state + 0x6d_2b_79_f5) | 0
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state)
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed

    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4_294_967_296
  }
}

const formatDay = (time: number): string =>
  new Date(time).toISOString().slice(0, 10)

/** One quote a minute, from 09:45 to 10:30 in Tokyo, for each weekday of a year */
const buildSampleQuotes = (): Quote[] => {
  const random = buildRandom(955)
  const quotes: Quote[] = []
  let price = 155

  for (let day = FIRST_DAY; day <= LAST_DAY; day += DAY) {
    const isWeekend = [0, 6].includes(new Date(day).getUTCDay())
    if (isWeekend) continue

    const date = formatDay(day)
    const isGotobi = new Date(day).getUTCDate() % 5 === 0

    for (let minute = 585; minute <= 630; minute += 1) {
      const isAfterFix = minute > 595 && minute <= 620
      const drift = isGotobi && isAfterFix ? -0.000013 : 0
      price *= 1 + drift + (random() - 0.5) * 0.0004

      quotes.push({
        date,
        time: `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`,
        bid: price - 0.002,
        ask: price + 0.002,
      })
    }
  }

  return quotes
}

const SAMPLE_QUOTES = buildSampleQuotes()

export { SAMPLE_HOLIDAYS, SAMPLE_QUOTES }
