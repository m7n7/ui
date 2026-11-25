import { offsetPolygon, toScreen } from "./project.js"
import type { IsoPoint3, ScreenPoint } from "./project.js"
import type { IsoLevel, IsoLink } from "./types.js"
import type { Tone } from "../types.js"

/** Side of a cell, in x and y units */
const CELL = 28
/** Height of a slab's sides */
const THICKNESS = 14
/** Space between the panes of a level, along the screen's horizontal */
const PANE_GAP = 40
/** Free height between a slab's sides and the top of the level below */
const LEVEL_GAP = 72
/** Space around the drawing, for strokes and arrowheads */
const PADDING = 8
/**
 * Space between a slab and its outline, in viewBox units: 2 for the gap, as
 * the kit's focus ring takes `--asd14-focus-offset`, and 1 for half of the 2px
 * stroke
 */
const OUTLINE_OFFSET = 3
const FONT_SIZE = 12
const CHAR_WIDTH = 7.2
const LABEL_OFFSET = 6

type IsoLayoutCell = {
  id: string
  /** `"<pane id>/<cell id>"` */
  target: string
  label?: string
  points: ScreenPoint[]
}

type IsoLayoutPane = {
  id: string
  levelIndex: number
  /** The 6 corners of the slab: its top face's back corners, then the bottom corners of both sides */
  silhouette: ScreenPoint[]
  /** The silhouette, grown by the gap and half the stroke width */
  outline: ScreenPoint[]
  label: string
  tone: Tone
  top: ScreenPoint[]
  left: ScreenPoint[]
  right: ScreenPoint[]
  /** Path of the grid lines on the top face */
  lines: string
  cells: IsoLayoutCell[]
}

type IsoLayoutLink = {
  key: string
  from: string
  to: string
  variant: "solid" | "dashed"
  /** The upper of the 2 levels the link joins, from 0 */
  upperLevel: number
  /** The lower of the 2 levels the link joins. Equal to `upperLevel` inside one level */
  lowerLevel: number
  start: ScreenPoint
  end: ScreenPoint
  label?: { text: string; at: ScreenPoint; anchor: "start" | "middle" | "end" }
}

type IsoLayout = {
  viewBox: string
  panes: IsoLayoutPane[]
  links: IsoLayoutLink[]
  /** Centre of each level's slab, as a percentage of the view box's height */
  levelTops: number[]
}

type ComputeIsoLayoutFn = (
  levels: readonly IsoLevel[],
  links: readonly IsoLink[]
) => IsoLayout

type PlacedPane = {
  levelIndex: number
  origin: { x: number; y: number; z: number }
  width: number
  depth: number
}

const toPoints = (points: IsoPoint3[]): ScreenPoint[] => points.map(toScreen)

/** Find where the segment first crosses the outline, from `start`. Without a crossing, it returns `end` */
const clipToOutline = (
  start: ScreenPoint,
  end: ScreenPoint,
  outline: ScreenPoint[] | undefined
): ScreenPoint => {
  let nearest = 1
  const dx = end.left - start.left
  const dy = end.top - start.top

  outline?.forEach((a, index) => {
    const b = outline[(index + 1) % outline.length]

    if (b === undefined) {
      return
    }

    const ex = b.left - a.left
    const ey = b.top - a.top
    const denominator = dx * ey - dy * ex

    if (denominator === 0) {
      return
    }

    const t =
      ((a.left - start.left) * ey - (a.top - start.top) * ex) / denominator
    const u =
      ((a.left - start.left) * dy - (a.top - start.top) * dx) / denominator

    if (t > 0 && t < nearest && u >= 0 && u <= 1) {
      nearest = t
    }
  })

  return { left: start.left + dx * nearest, top: start.top + dy * nearest }
}

/**
 * Compute every screen point of the stack: the slabs, the cells, the links, the
 * view box and the centre of each level. Links that name an unknown pane or
 * cell are skipped.
 *
 * @example
 * computeIsoLayout(
 *   [{ id: "a", panes: [{ id: "p", label: "P", columns: 2, rows: 2 }] }],
 *   [],
 * ).viewBox
 * // => "-64 -8 128 ..."
 */
const computeIsoLayout: ComputeIsoLayoutFn = (levels, links) => {
  const sizes = levels.map(level =>
    level.panes.map(pane => ({
      width: pane.columns * CELL,
      depth: pane.rows * CELL,
    }))
  )
  const diamonds = sizes.flat().map(size => size.width + size.depth)
  const maxDiamond = Math.max(0, ...diamonds)
  const levelWidths = sizes.map(row =>
    row.reduce(
      (sum, size, index) =>
        sum + size.width + size.depth + (index > 0 ? PANE_GAP : 0),
      0
    )
  )
  const maxLevelWidth = Math.max(0, ...levelWidths)
  const levelStep = maxDiamond / 2 + THICKNESS + LEVEL_GAP

  const placed = new Map<string, PlacedPane>()

  levels.forEach((level, levelIndex) => {
    let offset = (maxLevelWidth - (levelWidths[levelIndex] ?? 0)) / 2

    level.panes.forEach((pane, paneIndex) => {
      const { width = 0, depth = 0 } = sizes[levelIndex]?.[paneIndex] ?? {}
      // Solve the pane's centre: `left` at `offset + (width + depth) / 2`, and
      // `top` at the same height as the other panes of the level
      const sum = (maxDiamond - (width + depth)) / 2
      const difference = offset + depth

      placed.set(pane.id, {
        levelIndex,
        origin: {
          x: (difference + sum) / 2,
          y: (sum - difference) / 2,
          z: -levelIndex * levelStep,
        },
        width,
        depth,
      })
      offset += width + depth + PANE_GAP
    })
  })

  const bounds: ScreenPoint[] = []
  const layoutPanes: IsoLayoutPane[] = []
  const centerTops: number[][] = levels.map(() => [])

  levels.forEach(level => {
    level.panes.forEach(pane => {
      const place = placed.get(pane.id)

      if (place === undefined) {
        return
      }

      const { origin, width, depth } = place
      const { x, y, z } = origin
      const bottom = z - THICKNESS
      const top = toPoints([
        { x, y, z },
        { x: x + width, y, z },
        { x: x + width, y: y + depth, z },
        { x, y: y + depth, z },
      ])
      const left = toPoints([
        { x, y: y + depth, z },
        { x: x + width, y: y + depth, z },
        { x: x + width, y: y + depth, z: bottom },
        { x, y: y + depth, z: bottom },
      ])
      const right = toPoints([
        { x: x + width, y: y + depth, z },
        { x: x + width, y, z },
        { x: x + width, y, z: bottom },
        { x: x + width, y: y + depth, z: bottom },
      ])

      const silhouette = [
        top[0],
        top[1],
        right[2],
        right[3],
        left[3],
        top[3],
      ].filter((point): point is ScreenPoint => point !== undefined)
      const outline = offsetPolygon(silhouette, OUTLINE_OFFSET)

      bounds.push(...top, ...left, ...right, ...outline)
      centerTops[place.levelIndex]?.push(
        toScreen({ x: x + width / 2, y: y + depth / 2, z: z - THICKNESS / 2 })
          .top
      )

      const lineParts: string[] = []

      for (let column = 0; column <= pane.columns; column += 1) {
        const a = toScreen({ x: x + column * CELL, y, z })
        const b = toScreen({ x: x + column * CELL, y: y + depth, z })

        lineParts.push(`M${a.left} ${a.top}L${b.left} ${b.top}`)
      }

      for (let row = 0; row <= pane.rows; row += 1) {
        const a = toScreen({ x, y: y + row * CELL, z })
        const b = toScreen({ x: x + width, y: y + row * CELL, z })

        lineParts.push(`M${a.left} ${a.top}L${b.left} ${b.top}`)
      }

      layoutPanes.push({
        id: pane.id,
        levelIndex: place.levelIndex,
        silhouette,
        outline,
        label: pane.label,
        tone: pane.tone ?? "accent",
        top,
        left,
        right,
        lines: lineParts.join(""),
        cells: (pane.cells ?? []).map(cell => {
          const cx = x + cell.column * CELL
          const cy = y + cell.row * CELL

          return {
            id: cell.id,
            target: `${pane.id}/${cell.id}`,
            ...(cell.label === undefined ? {} : { label: cell.label }),
            points: toPoints([
              { x: cx, y: cy, z },
              { x: cx + CELL, y: cy, z },
              { x: cx + CELL, y: cy + CELL, z },
              { x: cx, y: cy + CELL, z },
            ]),
          }
        }),
      })
    })
  })

  const cellCenters = new Map<string, ScreenPoint & { levelIndex: number }>()

  levels.forEach(level => {
    level.panes.forEach(pane => {
      const place = placed.get(pane.id)

      pane.cells?.forEach(cell => {
        if (place !== undefined) {
          cellCenters.set(`${pane.id}/${cell.id}`, {
            ...toScreen({
              x: place.origin.x + (cell.column + 0.5) * CELL,
              y: place.origin.y + (cell.row + 0.5) * CELL,
              z: place.origin.z,
            }),
            levelIndex: place.levelIndex,
          })
        }
      })
    })
  })

  /** Where a link meets a pane, as seen from the other end */
  const paneAnchor = (
    place: PlacedPane,
    towards: "down" | "up" | "side-start" | "side-end",
    role: "start" | "end"
  ): ScreenPoint => {
    const { x, y, z } = place.origin
    const { width, depth } = place
    const bottom = z - THICKNESS

    // `towards` is where the link goes from this pane, if it starts here, or
    // where it comes from, if it ends here. A link that goes down uses the left
    // edges, and one that goes up the right edges
    if (towards === "down") {
      return role === "start"
        ? toScreen({ x: x + width / 2, y: y + depth, z: bottom })
        : toScreen({ x, y: y + depth / 2, z })
    }

    if (towards === "up") {
      return role === "start"
        ? toScreen({ x: x + width / 2, y, z })
        : toScreen({ x: x + width, y: y + depth / 2, z: bottom })
    }

    return towards === "side-start"
      ? toScreen({ x, y: y + depth, z })
      : toScreen({ x: x + width, y, z })
  }

  const layoutLinks: IsoLayoutLink[] = []
  const silhouettes = new Map(
    layoutPanes.map(pane => [pane.id, pane.silhouette])
  )

  links.forEach((link, index) => {
    const fromPane = placed.get(link.from.split("/")[0] ?? "")
    const toPane = placed.get(link.to.split("/")[0] ?? "")
    const fromCell = cellCenters.get(link.from)
    const toCell = cellCenters.get(link.to)

    if (
      fromPane === undefined ||
      toPane === undefined ||
      (link.from.includes("/") && fromCell === undefined) ||
      (link.to.includes("/") && toCell === undefined)
    ) {
      return
    }

    const direction =
      toPane.levelIndex > fromPane.levelIndex
        ? "down"
        : toPane.levelIndex < fromPane.levelIndex
          ? "up"
          : "side"
    const rawStart =
      fromCell ??
      paneAnchor(
        fromPane,
        direction === "side" ? "side-end" : direction,
        "start"
      )
    const rawEnd =
      toCell ??
      paneAnchor(
        toPane,
        direction === "side"
          ? "side-start"
          : direction === "down"
            ? "down"
            : "up",
        "end"
      )
    const start = rawStart
    // An upward cell link ends where its line meets the lower edge of the
    // upper slab, which covers the rest
    const end =
      direction === "up" && toCell !== undefined
        ? clipToOutline(
            start,
            rawEnd,
            silhouettes.get(link.to.split("/")[0] ?? "")
          )
        : rawEnd
    const isPaneLink = fromCell === undefined && toCell === undefined
    const middle = {
      left: (start.left + end.left) / 2,
      top: (start.top + end.top) / 2,
    }
    const labelText = link.label

    // A pane link that goes down has its label at the left, one that goes up
    // at the right, and one between side-by-side panes above
    const labelAnchor =
      isPaneLink && direction === "down"
        ? "end"
        : isPaneLink && direction === "side"
          ? "middle"
          : "start"
    const labelAt: ScreenPoint =
      labelAnchor === "end"
        ? { left: middle.left - LABEL_OFFSET, top: middle.top }
        : labelAnchor === "middle"
          ? { left: middle.left, top: middle.top - LABEL_OFFSET }
          : { left: middle.left + LABEL_OFFSET, top: middle.top }

    bounds.push(start, end)

    if (labelText !== undefined) {
      const textWidth = labelText.length * CHAR_WIDTH
      const minLeft =
        labelAnchor === "end"
          ? labelAt.left - textWidth
          : labelAnchor === "middle"
            ? labelAt.left - textWidth / 2
            : labelAt.left
      const maxLeft =
        labelAnchor === "end"
          ? labelAt.left
          : labelAnchor === "middle"
            ? labelAt.left + textWidth / 2
            : labelAt.left + textWidth

      bounds.push(
        { left: minLeft, top: labelAt.top - FONT_SIZE },
        { left: maxLeft, top: labelAt.top + FONT_SIZE / 2 }
      )
    }

    layoutLinks.push({
      key: `${index}:${link.from}>${link.to}`,
      from: link.from,
      to: link.to,
      variant: link.variant ?? "solid",
      upperLevel: Math.min(fromPane.levelIndex, toPane.levelIndex),
      lowerLevel: Math.max(fromPane.levelIndex, toPane.levelIndex),
      start,
      end,
      ...(labelText === undefined
        ? {}
        : { label: { text: labelText, at: labelAt, anchor: labelAnchor } }),
    })
  })

  const lefts = bounds.map(point => point.left)
  const tops = bounds.map(point => point.top)
  const minLeft = Math.min(...lefts) - PADDING
  const minTop = Math.min(...tops) - PADDING
  const width = Math.max(...lefts) + PADDING - minLeft
  const height = Math.max(...tops) + PADDING - minTop

  if (bounds.length === 0) {
    return { viewBox: "0 0 0 0", panes: [], links: [], levelTops: [] }
  }

  return {
    viewBox: `${minLeft} ${minTop} ${width} ${height}`,
    panes: layoutPanes,
    links: layoutLinks,
    levelTops: centerTops.map(values => {
      const center =
        values.length === 0
          ? 0
          : values.reduce((sum, value) => sum + value, 0) / values.length

      return ((center - minTop) / height) * 100
    }),
  }
}

export { computeIsoLayout, FONT_SIZE }
export type {
  ComputeIsoLayoutFn,
  IsoLayout,
  IsoLayoutCell,
  IsoLayoutLink,
  IsoLayoutPane,
}
