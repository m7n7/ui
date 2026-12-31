import { read } from "@asd14/m/object"
import { toBounds } from "../../../utils/bounds.js"
import { clamp, toNearestStep } from "../../../utils/step.js"
import type {
  CellArea,
  CellPosition,
  FlowBoardCamera,
  FlowBoardNode,
  NodeSize,
} from "../types.js"

/**
 * One step of the zoom, and its limits. A quarter of a cell is 2 × 4 pixels, so at
 * each step a cell keeps a whole number of pixels
 */
const ZOOM_STEP = 0.25
const MIN_ZOOM = 0.25
const MAX_ZOOM = 2

/** The empty cells between the nodes and the edge of the board, after a fit */
const FIT_MARGIN = { columns: 2, rows: 1 } as const

/** The width of the drawer with a node's form: enough for a line of code */
const DRAWER_COLUMNS = 60

const HOME_CAMERA: FlowBoardCamera = { x: 0, y: 0, zoom: 1 }

/**
 * Round a camera to a whole cell and a step of the zoom.
 *
 * @example
 * toSteppedCamera({ x: 1.6, y: 0, zoom: 0.8 }) // => { x: 2, y: 0, zoom: 0.75 }
 */
const toSteppedCamera = ({ x, y, zoom }: FlowBoardCamera): FlowBoardCamera => ({
  x: Math.round(x),
  y: Math.round(y),
  zoom: clamp(toNearestStep(zoom, ZOOM_STEP), { min: MIN_ZOOM, max: MAX_ZOOM }),
})

/**
 * Zoom a camera, and keep one cell where it is on the screen. It returns the same
 * camera at the limit of the zoom.
 *
 * @example
 * zoomTo({ x: 0, y: 0, zoom: 1 }, { zoom: 0.5, at: { x: 40, y: 10 } })
 * // => { x: -40, y: -10, zoom: 0.5 }
 */
const zoomTo = (
  camera: FlowBoardCamera,
  { zoom, at }: { zoom: number; at: CellPosition }
): FlowBoardCamera => {
  const next = toSteppedCamera({ ...camera, zoom }).zoom
  if (next === camera.zoom) return camera

  const scale = camera.zoom / next

  return toSteppedCamera({
    x: at.x - (at.x - camera.x) * scale,
    y: at.y - (at.y - camera.y) * scale,
    zoom: next,
  })
}

/** The cells a camera shows. The viewport is in cells at 100% */
const toVisibleArea = (
  { x, y, zoom }: FlowBoardCamera,
  viewport: NodeSize
): CellArea => ({
  x,
  y,
  columns: Math.floor(viewport.columns / zoom),
  rows: Math.floor(viewport.rows / zoom),
})

/**
 * The part of the viewport that the open drawer and the toolbar leave free. A column of
 * shadow sits before the drawer
 */
const toFreeViewport = (
  viewport: NodeSize,
  { isDrawerOpen, toolbarRows }: { isDrawerOpen: boolean; toolbarRows: number }
): NodeSize => {
  const columns = viewport.columns - DRAWER_COLUMNS - 1
  const rows = viewport.rows - toolbarRows

  return {
    columns: isDrawerOpen && columns > 0 ? columns : viewport.columns,
    rows: rows > 0 ? rows : viewport.rows,
  }
}

/** Convert nodes to the areas they take. It leaves out a node the board did not measure */
const toCellAreas = (
  nodes: readonly FlowBoardNode[],
  sizes: Readonly<Record<string, NodeSize>>
): CellArea[] =>
  nodes.flatMap(({ id, position }) => {
    const size = read(id, sizes)

    return size === undefined || size.columns === 0
      ? []
      : [{ ...position, ...size }]
  })

/** Convert nodes to the area each one takes, by its id, as `toCellAreas` does */
const toCellAreasById = (
  nodes: readonly FlowBoardNode[],
  sizes: Readonly<Record<string, NodeSize>>
): Readonly<Record<string, CellArea>> =>
  Object.fromEntries(
    nodes.flatMap(node =>
      toCellAreas([node], sizes).map(area => [node.id, area] as const)
    )
  )

/**
 * Find the smallest area that contains every other, or `undefined` without any.
 *
 * @example
 * findBounds([
 *   { x: -4, y: 0, columns: 10, rows: 2 },
 *   { x: 20, y: 6, columns: 10, rows: 2 },
 * ])
 * // => { x: -4, y: 0, columns: 34, rows: 8 }
 */
const findBounds = (areas: readonly CellArea[]): CellArea | undefined => {
  if (areas.length === 0) return undefined

  const { minX, maxX, minY, maxY } = toBounds(
    areas.flatMap(({ x, y, columns, rows }) => [
      { x, y },
      { x: x + columns, y: y + rows },
    ])
  )

  return { x: minX, y: minY, columns: maxX - minX, rows: maxY - minY }
}

/**
 * Show a whole area in the middle of the viewport, at the largest step of the zoom
 * that does, up to 100%. An area too large for 25% shows its middle.
 *
 * @example
 * toFittedCamera(
 *   { x: 0, y: 0, columns: 200, rows: 40 },
 *   { columns: 160, rows: 60 }
 * )
 * // => { x: -7, y: -20, zoom: 0.75 }
 */
const toFittedCamera = (
  area: CellArea,
  viewport: NodeSize
): FlowBoardCamera => {
  const scale = Math.min(
    viewport.columns / (area.columns + 2 * FIT_MARGIN.columns),
    viewport.rows / (area.rows + 2 * FIT_MARGIN.rows)
  )
  const zoom = clamp(Math.floor(scale / ZOOM_STEP) * ZOOM_STEP, {
    min: MIN_ZOOM,
    max: 1,
  })

  return toSteppedCamera({
    x: area.x + (area.columns - viewport.columns / zoom) / 2,
    y: area.y + (area.rows - viewport.rows / zoom) / 2,
    zoom,
  })
}

/** Move the start of a visible range as little as it takes to show another range */
const revealRange = (
  visible: { start: number; size: number },
  range: { start: number; size: number }
): number => {
  const isBefore = range.start < visible.start
  const isAfter = range.start + range.size > visible.start + visible.size
  // All of it shows, or it already fills what shows
  if (isBefore === isAfter) return visible.start

  return isBefore || range.size > visible.size
    ? range.start
    : range.start + range.size - visible.size
}

/**
 * Move a camera as little as it takes to show an area, eg. a node the user tabs to.
 * It returns the same camera when the area already shows.
 *
 * @example
 * toRevealedCamera(
 *   { x: 0, y: 0, zoom: 1 },
 *   { x: 90, y: 2, columns: 20, rows: 4 },
 *   { columns: 100, rows: 40 }
 * )
 * // => { x: 10, y: 0, zoom: 1 }
 */
const toRevealedCamera = (
  camera: FlowBoardCamera,
  area: CellArea,
  viewport: NodeSize
): FlowBoardCamera => {
  const visible = toVisibleArea(camera, viewport)
  const x = revealRange(
    { start: visible.x, size: visible.columns },
    { start: area.x, size: area.columns }
  )
  const y = revealRange(
    { start: visible.y, size: visible.rows },
    { start: area.y, size: area.rows }
  )

  return x === camera.x && y === camera.y ? camera : { ...camera, x, y }
}

export {
  DRAWER_COLUMNS,
  findBounds,
  HOME_CAMERA,
  MAX_ZOOM,
  MIN_ZOOM,
  toCellAreas,
  toCellAreasById,
  toFittedCamera,
  toFreeViewport,
  toRevealedCamera,
  toSteppedCamera,
  toVisibleArea,
  ZOOM_STEP,
  zoomTo,
}
