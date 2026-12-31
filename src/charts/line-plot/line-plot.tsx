/* eslint-disable react/forbid-dom-props --
   The columns and the rows of the plot are known only at render */

import { useState } from "react"
import type { FC, PointerEvent } from "react"

import css from "./line-plot.module.css"
import { GLYPHS } from "../../glyphs/index.js"
import { useElementCells } from "../../hooks/element-cells/element-cells.js"
import { CELL } from "../../utils/cell-size.js"
import { cn } from "../../utils/cn.js"
import type { CssVariableStyle } from "../../utils/css-variable-style.js"
import { buildLinearScale, toNiceTicks } from "../../utils/linear-scale.js"

/** The rows from one line of the grid to the next, at least */
const ROWS_PER_TICK = 2

type LinePlotPoint = {
  x: number
  /** `undefined` or `NaN` breaks the line, eg. on a day without a price */
  y: number | undefined
}

type LinePlotSeries = {
  /** Names the line, eg. "After costs" */
  name: string
  /** The points, by `x` from low to high */
  points: readonly LinePlotPoint[]
}

type LinePlotProps = {
  /** Names the plot for screen readers, eg. "Total return" */
  "aria-label": string
  /**
   * One line, or two. The second takes another color. A third color would be too
   * close to one of them in some themes, so draw a second plot instead
   */
  "series":
    | readonly [LinePlotSeries]
    | readonly [first: LinePlotSeries, second: LinePlotSeries]
  /**
   * The rows of the lines, 3 or more, without the row of names above them and
   * the row of the x axis below
   *
   * @default 9
   */
  "rows"?: number
  /**
   * Format a value of the x axis, eg. a timestamp as a date
   *
   * @default String
   */
  "formatX"?: (x: number) => string
  /**
   * Format a value of the y axis
   *
   * @default String
   */
  "formatY"?: (y: number) => string
  /** Classes on the root element, eg. a utility like `stack-2` */
  "className"?: string
}

const isPresent = (value: number | undefined): value is number =>
  Number.isFinite(value)

const formatLinePath = (
  points: readonly LinePlotPoint[],
  toPixels: (point: { x: number; y: number }) => { left: number; top: number }
): string => {
  let isPenDown = false

  return points
    .map(({ x, y }) => {
      if (!isPresent(y)) {
        isPenDown = false
        return ""
      }

      const { left, top } = toPixels({ x, y })
      const command = isPenDown ? "L" : "M"
      isPenDown = true

      return `${command}${left.toFixed(1)} ${top.toFixed(1)}`
    })
    .join("")
}

/**
 * A line chart on the cell grid, as wide as its parent. The row above the lines
 * names each one and gives its last value, or its value under the pointer.
 *
 * Each label and each line of the grid sits on whole cells. The data draws
 * between them.
 *
 * @example
 * <LinePlot
 *   aria-label="Total return"
 *   series={[{ name: "After costs", points: [{ x: 0, y: 0 }, { x: 1, y: 3 }] }]}
 *   formatY={y => `${y}bp`}
 * />
 */
const LinePlot: FC<LinePlotProps> = ({
  "aria-label": ariaLabel,
  series,
  rows = 9,
  formatX = String,
  formatY = String,
  className,
}) => {
  const [cells, ref] = useElementCells()
  const [hoveredX, setHoveredX] = useState<number>()

  const xs = [
    ...new Set(series.flatMap(({ points }) => points.map(({ x }) => x))),
  ].sort((left, right) => left - right)
  const ys = series
    .flatMap(({ points }) => points.map(({ y }) => y))
    .filter(isPresent)
  const firstX = xs[0]
  const lastX = xs.at(-1)

  if (firstX === undefined || lastX === undefined || ys.length === 0) {
    return (
      <div ref={ref} className={cn(css["base"], className)}>
        No data
      </div>
    )
  }

  const ticks = toNiceTicks(
    // A spread of 130,000 values or more throws
    [
      ys.reduce((low, y) => Math.min(low, y)),
      ys.reduce((high, y) => Math.max(high, y)),
    ],
    Math.max(1, Math.floor((rows - 1) / ROWS_PER_TICK))
  )
  const lowTick = ticks[0] ?? 0
  const highTick = ticks.at(-1) ?? 0

  // The labels of the y axis take their longest one, and a column of space
  const labelColumns = Math.max(...ticks.map(y => formatY(y).length)) + 1
  const columns = Math.max(1, cells.columns - labelColumns)
  // The plot counts in the pixels of a cell at 100%, and CSS scales it to the zoom
  const plot = { width: columns * CELL.width, height: rows * CELL.height }

  const toLeft = buildLinearScale({
    domain: [firstX, lastX],
    range: [0.5, plot.width - 0.5],
  })
  // Each tick takes the same whole number of rows, so its line and its label sit
  // on a row, and the data keeps the scale of the ticks
  const steps = Math.max(1, ticks.length - 1)
  const rowsPerStep = Math.max(1, Math.floor((rows - 1) / steps))
  const toRow = buildLinearScale({
    domain: [lowTick, highTick],
    range: [rows - 1, rows - 1 - steps * rowsPerStep],
  })
  const toTop = (y: number) => toRow(y) * CELL.height + CELL.height / 2 - 0.5

  const shownX = hoveredX ?? lastX

  const handlePointerMove = (event: PointerEvent<SVGSVGElement>) => {
    const { left, width } = event.currentTarget.getBoundingClientRect()
    const pointer = ((event.clientX - left) / width) * plot.width
    const nearest = xs.reduce((best, x) =>
      Math.abs(toLeft(x) - pointer) < Math.abs(toLeft(best) - pointer)
        ? x
        : best
    )
    setHoveredX(nearest)
  }
  const handlePointerLeave = () => {
    setHoveredX(undefined)
  }

  const plotStyle: CssVariableStyle = {
    "--mtnt-line-plot-label-columns": labelColumns,
    "--mtnt-line-plot-columns": columns,
    "--mtnt-line-plot-rows": rows,
  }
  const toLabelStyle = (y: number): CssVariableStyle => ({
    "--mtnt-line-plot-label-row": toRow(y),
  })

  return (
    <div
      ref={ref}
      className={cn(css["base"], className)}
      role="group"
      aria-label={ariaLabel}>
      <div className={css["legend"]}>
        {series.map(({ name, points }, index) => {
          const y = points.find(point => point.x === shownX)?.y

          return (
            <span key={name} className={css["series"]}>
              <span
                className={cn(css["key"], css[`series-${index + 1}`])}
                aria-hidden="true">
                {GLYPHS.lines.horizontal.repeat(2)}
              </span>
              {name}
              <span className={css["value"]}>
                {isPresent(y) ? formatY(y) : "–"}
              </span>
            </span>
          )
        })}
        {hoveredX === undefined ? undefined : (
          <span className={css["hovered-x"]}>{formatX(hoveredX)}</span>
        )}
      </div>
      <div className={css["plot"]} style={plotStyle} aria-hidden="true">
        {ticks.map(y => (
          <span key={y} className={css["label"]} style={toLabelStyle(y)}>
            {formatY(y)}
          </span>
        ))}
        <svg
          className={css["lines"]}
          viewBox={`0 0 ${plot.width} ${plot.height}`}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}>
          {ticks.map(y => (
            <path
              key={y}
              className={css["grid"]}
              d={`M0 ${toTop(y)}H${plot.width}`}
            />
          ))}
          {series.map(({ name, points }, index) => (
            <path
              key={name}
              className={cn(css["line"], css[`series-${index + 1}`])}
              d={formatLinePath(points, ({ x, y }) => ({
                left: toLeft(x),
                top: toTop(y),
              }))}
            />
          ))}
          {hoveredX === undefined ? undefined : (
            <path
              className={css["crosshair"]}
              d={`M${toLeft(hoveredX)} 0V${plot.height}`}
            />
          )}
        </svg>
      </div>
      <div className={css["axis"]}>
        <span>{formatX(firstX)}</span>
        <span>{formatX(lastX)}</span>
      </div>
    </div>
  )
}

LinePlot.displayName = "MTNTLinePlot"

export { LinePlot }
export type { LinePlotPoint, LinePlotProps, LinePlotSeries }
