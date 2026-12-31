type Range = readonly [from: number, to: number]

/** Convert a value of the domain to a place in the range */
type LinearScale = (value: number) => number

/**
 * Build a function that places a value of the domain in the range, eg. a price
 * on a chart's pixels. In a domain without a width, each value takes the middle
 * of the range.
 *
 * @example
 * const toY = buildLinearScale({ domain: [0, 10], range: [160, 0] })
 * toY(5) // => 80
 */
const buildLinearScale = ({
  domain: [start, end],
  range: [from, to],
}: {
  domain: Range
  range: Range
}): LinearScale =>
  start === end
    ? () => (from + to) / 2
    : value => from + ((value - start) / (end - start)) * (to - from)

/**
 * Find round values that cover a domain, about `count` of them, with a step of
 * 1, 2 or 5 times a power of 10. The first and the last lie on or outside of
 * the domain.
 *
 * @example
 * toNiceTicks([0.3, 9.2], 5) // => [0, 2, 4, 6, 8, 10]
 */
const toNiceTicks = ([start, end]: Range, count: number): number[] => {
  if (start === end) return [start]

  const roughStep = (end - start) / count
  const power = 10 ** Math.floor(Math.log10(roughStep))
  const step = ([1, 2, 5, 10].find(n => n * power >= roughStep) ?? 10) * power
  const first = Math.floor(start / step)
  const last = Math.ceil(end / step)

  // The product drifts, eg. 3 * 0.1, so it keeps 10 digits
  return Array.from({ length: last - first + 1 }, (_, index) =>
    Number(((first + index) * step).toPrecision(10))
  )
}

export { buildLinearScale, toNiceTicks }
export type { LinearScale, Range }
