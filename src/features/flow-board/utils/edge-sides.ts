import { read } from "@asd14/m/object"
import { findEdgePorts, isSameEdge } from "./connection.js"
import type { Ports } from "./connection.js"
import { formatEdgePortKeys, formatPortKey } from "./port-key.js"
import type { BoardPort, CellArea, FlowBoardEdge, PortSide } from "../types.js"

/** The side of its node an edge leaves, and the side of its node it enters */
type EdgeSides = Readonly<{ from: PortSide; to: PortSide }>

/** The sides of each port that an edge ends at, by the key of `formatPortKey` */
type PortSides = Readonly<Record<string, readonly PortSide[]>>

/** What the sides of the edges depend on */
type EdgePlacement = {
  ports: Ports
  /** Where each node is, by its id. The first render has not measured them */
  areas: Readonly<Record<string, CellArea>>
  hasAutoSides: boolean
}

/** A side for one end of some edges, as the action `setEdgeSide` takes it */
type EdgeSidePick = {
  edges: readonly FlowBoardEdge[]
  end: keyof EdgeSides
  side: PortSide | undefined
}

/**
 * Pick the sides of an edge by where its nodes are. An edge leaves towards its other
 * node, and enters from there. Two nodes that share a column join on their left, because
 * a flow reads from left to right, so its left is where it comes from.
 *
 * @example
 * findAutoSides(
 *   { x: 0, y: 0, columns: 10, rows: 5 },
 *   { x: 20, y: 0, columns: 10, rows: 5 }
 * )
 * // => { from: "right", to: "left" }
 */
const findAutoSides = (from: CellArea, to: CellArea): EdgeSides => {
  if (to.x >= from.x + from.columns) return { from: "right", to: "left" }
  if (from.x >= to.x + to.columns) return { from: "left", to: "right" }

  return { from: "left", to: "left" }
}

/** Find the sides of each port, the left one first, from the sides of the edges */
const toPortSides = (
  edges: readonly FlowBoardEdge[],
  edgeSides: readonly EdgeSides[]
): PortSides => {
  const ends = edges.flatMap((edge, index) => {
    const keys = formatEdgePortKeys(edge)
    const sides = edgeSides[index]

    return sides === undefined
      ? []
      : [
          { key: keys.from, side: sides.from },
          { key: keys.to, side: sides.to },
        ]
  })

  return Object.fromEntries(
    [...Map.groupBy(ends, ({ key }) => key)].map(([key, items]) => [
      key,
      (["left", "right"] as const).filter(side =>
        items.some(item => item.side === side)
      ),
    ])
  )
}

/**
 * Find the sides of each edge, in the order of `edges`. The side the user picked wins,
 * then the one of `findAutoSides`, then the one its port has without an edge.
 *
 * An input or an output with its name has one port, or the name would show twice. So it
 * moves when all its edges do, and stays where it is when they do not agree.
 */
const findEdgeSides = (
  edges: readonly FlowBoardEdge[],
  { ports, areas, hasAutoSides }: EdgePlacement
): readonly EdgeSides[] => {
  const pickedSides = edges.map((edge): EdgeSides => {
    const { output, input } = findEdgePorts(edge, ports)
    const from = read(edge.from, areas)
    const to = read(edge.to, areas)
    const auto =
      hasAutoSides && from !== undefined && to !== undefined
        ? findAutoSides(from, to)
        : undefined

    return {
      from: edge.fromSide ?? auto?.from ?? output?.portSide ?? "right",
      to: edge.toSide ?? auto?.to ?? input?.portSide ?? "left",
    }
  })
  const portSides = toPortSides(edges, pickedSides)

  const toOneSide = (port: BoardPort | undefined, side: PortSide): PortSide =>
    port?.hasLabel === true &&
    read(formatPortKey(port), portSides)?.length === 2
      ? port.portSide
      : side

  return pickedSides.map((sides, index) => {
    const edge = edges[index]
    if (edge === undefined) return sides

    const { output, input } = findEdgePorts(edge, ports)

    return {
      from: toOneSide(output, sides.from),
      to: toOneSide(input, sides.to),
    }
  })
}

/**
 * Find what a click on a port changes: its edges on `port.portSide` go to the other side
 * of the node. When one of them is the selected edge, it goes alone, unless the port
 * shows its name: then all its edges share the one port.
 *
 * An edge that would be on the other side without the user's pick gets `undefined`. So a
 * second click undoes the first, and the board picks the side again.
 */
const findSidePicks = (
  port: BoardPort,
  {
    edges,
    selectedEdge,
    ...placement
  }: EdgePlacement & {
    edges: readonly FlowBoardEdge[]
    selectedEdge: FlowBoardEdge | undefined
  }
): readonly EdgeSidePick[] => {
  const end = port.kind === "outputs" ? "from" : "to"
  const side: PortSide = port.portSide === "left" ? "right" : "left"
  const portKey = formatPortKey(port)
  const sides = findEdgeSides(edges, placement)
  const sidesWithoutPicks = findEdgeSides(
    edges.map(edge => ({
      ...edge,
      [end === "from" ? "fromSide" : "toSide"]: undefined,
    })),
    placement
  )

  const ends = edges
    .map((edge, index) => ({
      edge,
      side: sides[index]?.[end],
      sideWithoutPick: sidesWithoutPicks[index]?.[end],
    }))
    .filter(
      item =>
        formatEdgePortKeys(item.edge)[end] === portKey &&
        item.side === port.portSide
    )
  const selectedEnds = ends.filter(
    ({ edge }) =>
      !port.hasLabel &&
      selectedEdge !== undefined &&
      isSameEdge(edge, selectedEdge)
  )
  const movedEnds = selectedEnds.length === 0 ? ends : selectedEnds

  const picks: readonly EdgeSidePick[] = [
    {
      edges: movedEnds
        .filter(({ sideWithoutPick }) => sideWithoutPick === side)
        .map(({ edge }) => edge),
      end,
      side: undefined,
    },
    {
      edges: movedEnds
        .filter(({ sideWithoutPick }) => sideWithoutPick !== side)
        .map(({ edge }) => edge),
      end,
      side,
    },
  ]

  return picks.filter(pick => pick.edges.length !== 0)
}

export { findAutoSides, findEdgeSides, findSidePicks, toPortSides }
export type { EdgeSidePick, EdgeSides, PortSides }
